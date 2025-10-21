import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../../../../../service/axios/api";
import Loader from "../../../../../Components/Loader";
import { toast } from "react-toastify";
import PSRegistration from "../../../../Auth/PSRegistration";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Divider,
  CircularProgress,
  useTheme,
} from "@mui/material";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import HourglassBottomRoundedIcon from "@mui/icons-material/HourglassBottomRounded";
import { is } from "@amcharts/amcharts4/core";
import { jwtDecode } from "jwt-decode";

const WithOnboardingPaySprintBank2 = ({ children, userProfile }) => {
  const { state } = useLocation();
  const [isOnBoarded, setIsOnBoarded] = useState(null);
  const [onboardingData, setOnboardingData] = useState(null);
  const [isRegistred, setIsRegistred] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showOnboardingModal, setShowOnboardingModal] = useState(false);
  const [isProcessingOnboarding, setIsProcessingOnboarding] = useState(false);
  const [isPending,setIsPending] = useState(false);
  const [message,setMessage] = useState("");


  const theme = useTheme();

  useEffect(() => {
    async function getOnboardingData() {
      try {
        setIsLoading(true);
        const res = await api.post("/risk/getOnboardingStatus", {
          serviceId: state.activeService,
          category: state.active,
        });
debugger
        const onboarded = !!res.data.apes_value;
        setIsOnBoarded(onboarded);
        setIsRegistred(res.data.registration);
        setOnboardingData(res.data.apes_value);

        if (!onboarded) {
          setShowOnboardingModal(true);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    }

    getOnboardingData();
  }, [state.active, state.activeService, isRegistred]);


  useEffect(() => {
    async function checkOnBoardingStatus() {
      debugger
      const token = localStorage.getItem("token");
      const decoded = jwtDecode(token);
      try {
        const response = await api.post("/apes/get-onboarded-users", {
          userDetails : decoded.userId,
        });
        if(response.data.is_approved == "Verification-Pending" || response.data.is_approved == "Pending"){
          setIsPending(true);
          setMessage(response.data.message);

        }else{
          setIsPending(false);
          setMessage(response.data.message);
        }
        
      } catch (error) {
       
      }
    }
    if(onboardingData){
      checkOnBoardingStatus();

    }
  },[])

  async function handleProceedToOnboarding() {
    setIsProcessingOnboarding(true);
    try {
      const response = await api.post("/apes/merchat-onboarding", {});
  
      const redirectUrl = response.data?.data?.redirecturl;
  
      if (redirectUrl) {
        window.open(redirectUrl, "_blank", "noopener,noreferrer");
        toast.success("Onboarding process started in a new tab.");
      } else {
        throw new Error("Onboarding initiation failed.");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error?.message || "Onboarding failed. Please try again.");
    } finally {
      setIsProcessingOnboarding(false);
    }
  }
  
  async function handleRegistration(fingerData, adhaarnumber, mobilenumber, bank) {
    try {
      await api.post("/apes/paysprint-reg", {
        biometricData: fingerData,
        adhaarnumber,
        mobilenumber,
        bank,
      });
      setIsRegistred(true);
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  }

  if (isLoading) return <Loader />;

  if(isPending){
    return <Dialog
    open={isPending}
    onClose={() => {}}
    maxWidth="sm"
    fullWidth
    PaperProps={{
      sx: {
        borderRadius: 3,
        p: 2,
        background: theme.palette.background.default,
      },
    }}
  >
   <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <WarningAmberRoundedIcon color="warning" />
              <Typography variant="h6">Verification Pending</Typography>
            </DialogTitle>
            <DialogContent dividers>
              <Typography variant="body1" gutterBottom>
                Your onboarding request has been received and is currently under verification. We’ll notify you once it’s approved.
              </Typography>

              <Typography variant="body1" gutterBottom>
                {message}
              </Typography>
              <Box
                display="flex"
                alignItems="center"
                justifyContent="center"
                mt={3}
                flexDirection="column"
                gap={1}
              >
                <CircularProgress size={24} />
                <Typography variant="caption" color="text.secondary">
                  Waiting for verification...
                </Typography>
              </Box>
            </DialogContent>
            <DialogActions sx={{ justifyContent: "flex-end", px: 3, pb: 2 }}>
              <Typography variant="caption" color="text.secondary">
                Contact support for more details.
              </Typography>
            </DialogActions>
  </Dialog>
  }



  if (isOnBoarded && !isRegistred && !isPending) {
    return (
      <PSRegistration
        Outletid={onboardingData}
        bank="bank2"
        handleRegistration={handleRegistration}
      />
    );
  }

  return (
    <>
      <Dialog
        open={showOnboardingModal}
        onClose={() => {}}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            p: 2,
            background: theme.palette.background.default,
          },
        }}
      >
        <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <WarningAmberRoundedIcon color="warning" />
          <Typography variant="h6">Service Not Active</Typography>
        </DialogTitle>

        <DialogContent dividers>
          <Typography variant="body1" gutterBottom>
            This service is not currently active for your account. To use this service, you need to complete onboarding.
          </Typography>

         

          <Divider sx={{ my: 2 }} />

          <Typography variant="body2" color="text.secondary">
            <strong>Before you proceed, please ensure the following:</strong>
            <ul style={{ marginTop: 8, paddingLeft: 18 }}>
              <li>Complete your eKYC process.</li>
              <li>Use your Aadhaar-linked mobile number.</li>
              <li>Biometric verification (fingerprint) is mandatory.</li>
              <li>Your contact info should be up to date.</li>
            </ul>
          </Typography>

          {isProcessingOnboarding && (
            <Box
              display="flex"
              alignItems="center"
              justifyContent="center"
              mt={3}
              flexDirection="column"
              gap={1}
            >
              <CircularProgress size={24} />
              <Typography variant="caption" color="text.secondary" mt={1}>
                Processing onboarding, please wait...
              </Typography>
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{ justifyContent: "space-between", px: 3, pb: 2 }}>
          <Typography variant="caption" color="text.secondary">
            Contact support if you face any issues.
          </Typography>
          <Button
            onClick={handleProceedToOnboarding}
            variant="contained"
            size="large"
            disableElevation
            disabled={isProcessingOnboarding}
            startIcon={isProcessingOnboarding ? <CircularProgress size={18} /> : <HourglassBottomRoundedIcon />}
          >
            {isProcessingOnboarding ? "Processing..." : "Proceed to Onboarding"}
          </Button>
        </DialogActions>
      </Dialog>


      

      {isOnBoarded && isRegistred && React.cloneElement(children, { onboardingData })}
    </>
  );
};

export default WithOnboardingPaySprintBank2;
