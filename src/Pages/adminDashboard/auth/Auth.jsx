import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { riskInfoByID } from "../../../service/loginService";
import { toast } from "react-toastify";
import Loader from "../../../Components/Loader";
import UpdateProfile from "../User/UpdateProfile";

const Auth = ({ children }) => {
  const [serviceInfo, setServiceInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const { state, pathname } = location;
  const token = localStorage.getItem('token')

  const {ekycStatus} = jwtDecode(token);
  console.log(ekycStatus)
  useEffect(() => {
    if (pathname !== "/admin" && pathname !== "/admin/") {
      const fetchServiceInfo = async () => {
        try {
          const token = localStorage.getItem('token')
          const decoded = jwtDecode(token);
          const services = await riskInfoByID(decoded.userId);
          setServiceInfo(services.service);
        } catch (error) {
          toast.error(error || "Something went wrong");
        } finally {
          setLoading(false);
        }
      };

      fetchServiceInfo();
    } else {
      setLoading(false);
    }
  }, [pathname]);

  if (loading) {
    return <Loader /> ;
  }

  if (pathname !== "/admin" && pathname !== "/admin/") {
    if (!serviceInfo) {
      return <h1>Loading...</h1>;
    }
    
    let service
    if(!pathname.includes("report") || !pathname.includes("fund")){
      service = serviceInfo.filter(
        (risk) => risk.serviceId == state.activeService
      )[0];
    }
    

    const isVerified = service?.kycStatus || false;
    const isPurchased = service?.purchaseStatus || false;


    if (!isVerified) {
      return <h1>Please complete your KYC.</h1>;
    }

    if (!isPurchased) {
      return <h1>Please purchase this service.</h1>;
    }
  }

  return children;
};

export default Auth;
