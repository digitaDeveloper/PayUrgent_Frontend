import React, { useEffect, useState } from "react";
import { Tabs } from "antd";
import Withdrawal from "./Withdrawal";
import BalanceEnq from "./BalanceEnq";
import MiniStatement from "./MiniStatement";
import api from "../../../../service/axios/api";
import { toast } from "react-toastify";
import { getUserLocation } from "../../../../utils/Utility";
import Loader from "../../../../Components/Loader";
import { useLocation } from "react-router-dom";
import Auth2FACrydopay from "../../../Auth/Auth2FACrydopay";
import AuthAeps from "../../../Auth/AuthAeps";
import { updateWallet } from "../../../../store/reducer/userReducer";
import ResponsePopup from "../../../../Components/Popups/ResponcePopup";
import RecentTransection from "../../../../Components/BasicTable/RecentTransection";
import { useDispatch } from "react-redux";
import { Container, Row } from "reactstrap";
import AadharPay from "./AadharPay";

const { TabPane } = Tabs;

const AepsCredoPayIndex = ({ onboardingData }) => {
  const [sharedState, setSharedState] = useState({
    cpId: onboardingData,
    mobile: "",
    aadhar: "",
    amount: 0,
    bankiin: null,
    selectedBiomatric: localStorage.getItem("device") || "mantra",
    reqType: "crydoPay",
    opCode: ""
  });
  const [refresh,setRefresh] = useState("")
  const [popupConfig, setPopupConfig] = useState({
    status: false,
    title: "",
    message: "",
    type: "",
  });

  function reset() {
    setSharedState({
      cpId: onboardingData,
      mobile: "",
      aadhar: "",
      amount: 0,
      bankiin: null,
      selectedBiomatric: "mantra",
      reqType: "crydoPay"
    });
  }

  const handleStateChange = (key, value) => {
    setSharedState((prevState) => ({ ...prevState, [key]: value }));
  };

  const [isLoggedin, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { state } = useLocation();
  const { categories, active, activeService } = state;
  const dispath = useDispatch()
  function updateWalletBalance(balance) {
      dispath(updateWallet(balance))
      setRefresh(Math.floor(Math.random() * 1000) + 1)
  }


  useEffect(() => {
    async function checkLoginStatus() {
      try {
        const responce = await api.post("/apes/cyro-check-authenticate", {
          cpId: onboardingData,
        });
        ;
        setIsLoggedIn(true);
      } catch (error) {
        console.log(error);
        setIsLoggedIn(false);
      }
    }
    checkLoginStatus();
  }, []);

  async function handleLoginOutlet(data) {
    try {
      setIsLoading(true);
      const location = await getUserLocation();
      const responce = await api.post("/apes/cyro-authenticate", {
        biomatricData : data,
        cpId: onboardingData,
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


  const uniqueData = categories.find((c) => (c.id == active))?.operators || [];
  const operatorss = uniqueData.filter(
    (item, index, self) =>
      index === self.findIndex((t) => t.operatorCode === item.operatorCode)
  );
  useEffect(() => {
    const uniqueData = categories.find((c) => (c.id == active))?.operators || [];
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
              <AadharPay   sharedState={sharedState}
                onStateChange={handleStateChange}
                reset={reset}
                updateWalletBalance={updateWalletBalance}/> 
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

export default AepsCredoPayIndex;
