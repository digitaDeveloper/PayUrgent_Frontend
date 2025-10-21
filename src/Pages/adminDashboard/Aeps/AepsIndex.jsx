import React, { useEffect, useState } from "react";
import { Tabs } from "antd";
import Withdrawal from "./Withdrawal";
import BalanceEnq from "./BalanceEnq";
import MiniStatement from "./MiniStatement";
import AadhaarAuthPopup from "../../Auth/Auth2FA";
import api from "../../../service/axios/api";
import { toast } from "react-toastify";
import { getUserLocation } from "../../../utils/Utility";
import Loader from "../../../Components/Loader";
import { useLocation } from "react-router-dom";
import Auth2FAPsprint from "../../Auth/Auth2FAPsprint";
import Reports from "../../../Components/BasicTable/ReportTable";
import RecentTransection from "../../../Components/BasicTable/RecentTransection";
import { Container, Row } from "reactstrap";
import AuthAeps from "../../Auth/AuthAeps";
import { useDispatch } from "react-redux";
import { updateWallet } from "../../../store/reducer/userReducer";
import ResponsePopup from "../../../Components/Popups/ResponcePopup";

const { TabPane } = Tabs;

const AepsIndex = ({ onboardingData }) => {
  const [sharedState, setSharedState] = useState({
    outletId: onboardingData,
    mobile: "",
    aadhar: "",
    amount: 0,
    bankiin: null,
    selectedBiomatric: localStorage.getItem("device") || "mantra",
    reqType: "instantPay",
    opCode: ""
  });
  const [refresh,setRefresh] = useState("")
  const [popupConfig, setPopupConfig] = useState({
    status: false,
    title: "",
    message: "",
    type: "",
  });
  const dispath = useDispatch()
  function updateWalletBalance(balance) {
      dispath(updateWallet(balance))
      setRefresh(Math.floor(Math.random() * 1000) + 1)
  }

  const handleStateChange = (key, value) => {
    setSharedState((prevState) => ({ ...prevState, [key]: value }));
  };

  const [isLoggedin, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { state } = useLocation();
  const { categories, active, activeService } = state;
  useEffect(() => {
    async function checkLoginStatus() {
      try {
        const responce = await api.post("/apes/check-login", {
          OutletId: onboardingData,
        });
        ;
        setIsLoggedIn(true);
      } catch (error) {
        console.log(error);
        setIsLoggedIn(false);
      }
    }
    checkLoginStatus();
  }, [onboardingData, isLoggedin]);
  function reset() {
    setSharedState({
      outletId: onboardingData,
      mobile: "",
      aadhar: "",
      amount: 0,
      bankiin: null,
      selectedBiomatric: "mantra",
      reqType: "instantPay",
    });
  }
  async function handleLoginOutlet(data) {
    try {
      setIsLoading(true);
      const location = await getUserLocation();
      const responce = await api.post("/apes/initiate-login", {
        biometricData: data,
        outletId: onboardingData,
        ...location,
      });
      toast.success(`Login Successfully.`);
      setIsLoggedIn(true);
    } catch (error) {
      setIsLoggedIn(false);
      setPopupConfig({
        status: true,
        title: "Error",
        message: error.response?.data?.message || "Something went wrong",
        type: "error",
      });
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
              <h1>Aadhaar Pay</h1>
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

export default AepsIndex;
