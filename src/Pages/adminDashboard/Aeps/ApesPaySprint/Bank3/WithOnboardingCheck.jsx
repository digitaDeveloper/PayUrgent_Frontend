import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import api from "../../../../../service/axios/api";
import Loader from "../../../../../Components/Loader";
import { toast } from "react-toastify";
import PSRegistration from "../../../../Auth/PSRegistration";

const WithOnboardingPaySprint = ({ children }) => {
  
  const { state } = useLocation();
  const [isOnBoarded, setIsOnBoarded] = useState(null);
  const [onboardingData, setOnboardingData] = useState(null);
  const [isRegistred, setIsRegistred] =  useState(null);
  const [isLoading , setisLoading] = useState(false);
  useEffect(()=>{
    async function getOnboardingData () {
      try {
        setisLoading(true)
        const res = await api.post("/risk/getOnboardingStatus", {
          serviceId: state.activeService,
          category:  state.active
        });

        setIsOnBoarded(res.data.apes_value ? true : false);
        setIsRegistred(res.data.registration);

        setOnboardingData(res.data.apes_value);
        return res;
      } catch (error) {
        console.log(error);
      } finally {
        setisLoading(false)

      }
    }
    getOnboardingData()
  },[state.active,state.activeService , isRegistred])

  async function handleRegistration(){
    try {
      const res = await api.post('/aeps/paysprint-reg', {biometricData : fingerData,adhaarnumber,mobilenumber,bank})
      setIsRegistred(true)
    } catch (error) {
      toast.error(error.message)
    }
  }

  if (isLoading) {
    return <Loader />;
  }

  if (!isOnBoarded) {
    return <h3>This service is not active for you. Please connect with admin support.</h3>;
  }
  if(isOnBoarded && !isRegistred){
    return <PSRegistration Outletid={onboardingData} bank="bank2" handleRegistration={handleRegistration} />;

  }

  return React.cloneElement(children, { onboardingData });
};

export default WithOnboardingPaySprint;
