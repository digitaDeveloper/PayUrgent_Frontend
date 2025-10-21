import React, { useEffect, useState } from "react";
import { Tabs } from "antd";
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

const { TabPane } = Tabs;

const AepsPaySprintIndexBank1 = ({ onboardingData }) => {
  const [sharedState, setSharedState] = useState({
    merchant_code: onboardingData,
    mobile: "",
    aadhar: "",
    amount: 0,
    bankiin: null,
    selectedBiomatric: localStorage.getItem("device") || "mantra",
    reqType: "paySprint",
    bank: "bank1"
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
      bank: "bank1"
    });
  }

  const handleStateChange = (key, value) => {
    ;
    setSharedState((prevState) => ({ ...prevState, [key]: value }));
  };

  const [isLoggedin, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const {state} = useLocation()
  console.log('state', state);
  

  useEffect(() => {
    async function checkLoginStatus() {
      try {
        const responce = await api.post("/apes/paysprint-login-check", {
          bank: "bank1",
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
      setIsLoggedIn(false);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Tabs type="card" defaultActiveKey="1">
        <TabPane tab="Withdrawal" key="1">
          <Withdrawal
            sharedState={sharedState}
            onStateChange={handleStateChange}
            reset={reset}
          />
        </TabPane>
        <TabPane tab="Mini Statement" key="2">
          <MiniStatement
            sharedState={sharedState}
            onStateChange={handleStateChange}
            reset={reset}
          />
        </TabPane>
        <TabPane tab="Bal. Enquiry" key="3">
          <BalanceEnq
            sharedState={sharedState}
            onStateChange={handleStateChange}
            reset={reset}
          />
        </TabPane>
        <TabPane tab="Addhar Pay" key="4">
          <h1>Addhar Pay</h1>
        </TabPane>
      </Tabs>
      {!isLoggedin && (
        <AuthAeps handleLoginOutlet={handleLoginOutlet} />
      )}
      {isLoading && <Loader />}
    </>
  );
};

export default AepsPaySprintIndexBank1;
