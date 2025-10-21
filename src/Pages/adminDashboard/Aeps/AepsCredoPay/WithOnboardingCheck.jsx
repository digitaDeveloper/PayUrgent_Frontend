import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import api from "../../../../service/axios/api";
import Loader from "../../../../Components/Loader";

const WithOnboarding = ({ children }) => {
  
  const { state } = useLocation();
  const [isOnBoarded, setIsOnBoarded] = useState(null);
  const [onboardingData, setOnboardingData] = useState(null);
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
        setOnboardingData(res.data.apes_value);
        return res;
      } catch (error) {
        console.log(error);
      } finally {
        setisLoading(false)

      }
    }
    getOnboardingData()
  },[state.active,state.activeService])

  if (isLoading) {
    return <Loader />;
  }

  if (!isOnBoarded) {
    return <h3>This service is not active for you. Please connect with admin support.</h3>;
  }

  return React.cloneElement(children, { onboardingData });
};

export default WithOnboarding;
