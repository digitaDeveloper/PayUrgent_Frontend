import React, { useEffect, useState } from "react";
import { Row, Tabs } from "antd";
import Withdrawal from "./Withdrawal";
import BalanceEnq from "./BalanceEnq";
import MiniStatement from "./MiniStatement";
import AadhaarAuthPopup from "../../../../Auth/Auth2FA";
import api from "../../../../../service/axios/api";
import { toast } from "react-toastify";
import { getUserLocation } from "../../../../../utils/Utility";
import Loader from "../../../../../Components/Loader";
import { useLocation } from "react-router-dom";
import Auth2FAPsprint from "../../../../Auth/Auth2FAPsprint";
import AuthAeps from "../../../../Auth/AuthAeps";
import { updateWallet } from "../../../../../store/reducer/userReducer";
import { useDispatch } from "react-redux";
import { Container } from "reactstrap";
import RecentTransection from "../../../../../Components/BasicTable/RecentTransection";
import AadhaarPay from "./AadhaarPay";
import ResponsePopup from "../../../../../Components/Popups/ResponcePopup";

const { TabPane } = Tabs;

const AepsPaySprintIndexBank2 = ({ onboardingData }) => {
  
  const [sharedState, setSharedState] = useState({
    merchant_code: onboardingData,
    mobile: "",
    aadhar: "",
    amount: 0,
    bankiin: null,
    selectedBiomatric: localStorage.getItem("device") || "mantra",
    reqType: "paySprint",
    bank: "bank2"
  });

  function reset() {
    setSharedState({
      merchant_code: onboardingData,
      mobile: "",
      aadhar: "",
      amount: 0,
      bankiin: null,
      selectedBiomatric: "mantra",
      reqType: "paySprint",
      bank: "bank2"
    });
  }

  const handleStateChange = (key, value) => {
    ;
    setSharedState((prevState) => ({ ...prevState, [key]: value }));
  };
  const [popupConfig, setPopupConfig] = useState({
    status: false,
    title: "",
    message: "",
    type: "",
  });
  const [isLoggedin, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { state } = useLocation();
  debugger
  const { categories, active, activeService,catCode } = state;

  useEffect(() => {
    async function checkLoginStatus() {
      try {
        const responce = await api.post("/apes/paysprint-login-check", {
          bank: "bank2",
        });
        ;
        setIsLoggedIn(true);
      } catch (error) {
        
        toast.error(error.response.data.message);
        setIsLoggedIn(false);
      }
    }
    checkLoginStatus();
  }, []);

  async function handleLoginOutlet(data) {
    try {
      setIsLoading(true);
      const location = await getUserLocation();
      const responce = await api.post("/apes/paysprint-check", {
        biometricData : data,
        merchant_code: onboardingData,
        ...location,
      });
      toast.success(`Login Successfully.`);
      setIsLoggedIn(true);
    } catch (error) {
      setPopupConfig({
        status: true,
        title: "Error",
        message: error.response?.data?.message || "Something went wrong",
        type: "error",
      });
      setIsLoggedIn(false);

    } finally {
      setIsLoading(false);
    }
  }
  const [refresh,setRefresh] = useState("")

  const dispath = useDispatch()
  function updateWalletBalance(balance) {
      dispath(updateWallet(balance))
      setRefresh(Math.floor(Math.random() * 1000) + 1)
  }
  
  const uniqueData = categories.find((c) => (c.categoryCode === catCode
  ))?.operators || [];
  const operatorss = uniqueData.filter(
    (item, index, self) =>
      index === self.findIndex((t) => t.operatorCode === item.operatorCode)
  );
  useEffect(() => {
    const uniqueData = categories.find((c) => (c.categoryCode === catCode
    ))?.operators || [];
    const operatorss = uniqueData.filter(
      (item, index, self) =>
        index === self.findIndex((t) => t.operatorCode === item.operatorCode)
    );
    const withdrawalOperator = operatorss.find(
      (op) => op.name === "withdrawal"
    );
    if (withdrawalOperator) {
      setSharedState((prevState) => ({
        ...prevState,
        opCode: withdrawalOperator.operatorCode,
      }));
    }
  }, []);

  console.log(sharedState)
  const handleTabChange = (key) => {
    handleStateChange("opCode", key);
    console.log("Active Tab Key:", key);
  };

  return (
    <>
    <Tabs onChange={handleTabChange} type="card">
    {operatorss.map((op) => (
      <>
        {op.name === "withdrawal" && (
          <TabPane tab="Withdrawal"  key={op.operatorCode}>
            <Withdrawal
              sharedState={sharedState}
              onStateChange={handleStateChange}
              reset={reset}
              updateWalletBalance={updateWalletBalance}
            />
          </TabPane>
        )}
        {op.name === "miniStatement" && (
          <TabPane tab="Mini Statement" key={op.operatorCode}>
            <MiniStatement
              sharedState={sharedState}
              onStateChange={handleStateChange}
              reset={reset}
              updateWalletBalance={updateWalletBalance}
            />
          </TabPane>
        )}
        {op.name === "balEnquiry" && (
          <TabPane tab="Bal. Enquiry" key={op.operatorCode}>
            <BalanceEnq
              sharedState={sharedState}
              onStateChange={handleStateChange}
              reset={reset}
              updateWalletBalance={updateWalletBalance}
            />
          </TabPane>
        )}
        {op.name === "AadharPay" && (
          <TabPane tab="Aadhaar Pay" key={op.operatorCode}>
            <AadhaarPay 
             sharedState={sharedState}
             onStateChange={handleStateChange}
             reset={reset}
             updateWalletBalance={updateWalletBalance}
            />
          </TabPane>
        )}
        {op.name === "CashDeposit" && (
          <TabPane tab="Cash Deposit" key={op.operatorCode}>
            <h1>Cash Deposit</h1>
          </TabPane>
        )}
      </>
    ))}
  </Tabs>

  <Container fluid className="mt-3">
    <Row className="gap-3">
      <RecentTransection refresh={refresh} entity={"Transaction"} report_id={"2_11"} />
    </Row>
  </Container>
  {!isLoggedin && (
    <AuthAeps handleLoginOutlet={handleLoginOutlet} />
  )}
  {isLoading && <Loader />}
  {popupConfig.status && (
          <ResponsePopup
            type={popupConfig.type}
            title={popupConfig.title}
            message={popupConfig.message}
            isOpen={popupConfig.status}
            toggle={(prev) => setPopupConfig({ ...prev, status: false })}
          />
        )}
</>
  );
};

export default AepsPaySprintIndexBank2;
