import React, { useState } from "react";
import { Row, Col } from "reactstrap";
import { TextField, Button } from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { getUserLocation } from "../../../utils/Utility";
import OtpVerification from "../../../Components/VerifyPin/OtpVerification";
import { initKyc, verifyOtp } from "../../../service/authServices";
import { toast } from "react-toastify";
import ResponcePopup from "../../../Components/Popups/ResponcePopup";

import Loader from "../../../Components/Loader";
import ChangeOutlet from "../ChangeOutlet/ChangeOutlet";
import { useLocation } from "react-router-dom";
const OnBoarding = () => {
  const [open, setOpen] = useState(false);
  const [resp, setResp] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [openChange, setOpenChange] = useState(false);
  const [popupConfig, setPopupConfig] = useState({
    status: false,
    title: "",
    message: "",
    type: "",
  });
  const { state } = useLocation();
  console.log("state", state);
  const schema = z.object({
    mobile: z
      .string()
      .min(10, "Mobile Number must be 10 digits")
      .max(10, "Mobile Number must be 10 digits")
      .regex(/^\d+$/, "Mobile Number must contain only digits"),
    email: z.string().email("Invalid email address"),
    aadhar: z
      .string()
      .length(12, "Aadhaar Number must be 12 digits")
      .regex(/^\d+$/, "Aadhaar Number must contain only digits"),
    bankAccountNo: z.string().min(5, "Account Number is required"),
    pan: z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Invalid PAN Number"),
    bankIfsc: z.string().regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Invalid IFSC Code"),
  });

  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    const location = await getUserLocation();
    const formData = { ...data, ...location };
    try {
      setIsLoading(true);
      const res = await initKyc(formData);

      if (res.response.status == 201) {
        setPopupConfig({
          status: true,
          title: "Successfull",
          message: "Kyc verified onboarding successfull.",
          type: "success",
        });
      } else {
        setResp(res.response);
        setOpen(true);
      }
    } catch (error) {
      setPopupConfig({
        status: true,
        title: "Error",
        message: error.response.data.message,
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  async function onComplete(otp) {
    try {
      setIsLoading(true);
      const res = await verifyOtp({
        ...resp,
        otp,
        cateID: state.active,
        serviceID: state.activeService,
      });
      setOpen(false);
      setPopupConfig({
        status: true,
        title: "Successfull",
        message: "Kyc verified onboarding successfully.",
        type: "success",
      });
    } catch (error) {
      console.log(error.response.data.message);

      setPopupConfig({
        status: true,
        title: "Error",
        message: error.response.data.message || "Invalid Otp.",
        type: "error",
      });
    } finally {
      setOpen(false);
      setIsLoading(false);
    }
  }
  return (
    <div>
      <div class="container-aa" style={{ width: "90vw" }}>
        <div class="signup-content d-flex">
          <div class="signup-form">
            <h2 class="form-title">Onboarding</h2>

            <form onSubmit={handleSubmit(onSubmit)}>
              <Row>
                <Col xs="12" md="12" className="mb-3">
                  <Controller
                    name="mobile"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        size="small"
                        label="Mobile Number (Aadhaar Linked)"
                        variant="standard"
                        error={!!errors.mobile}
                        helperText={errors.mobile?.message}
                      />
                    )}
                  />
                </Col>
                <Col xs="12" md="12" className="mb-3">
                  <Controller
                    name="email"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        size="small"
                        label="Email ID"
                        variant="standard"
                        error={!!errors.email}
                        helperText={errors.email?.message}
                      />
                    )}
                  />
                </Col>
                <Col xs="12" md="12" className="mb-3">
                  <Controller
                    name="aadhar"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        size="small"
                        label="Aadhaar Number"
                        variant="standard"
                        error={!!errors.aadhar}
                        helperText={errors.aadhar?.message}
                      />
                    )}
                  />
                </Col>
                <Col xs="12" md="12" className="mb-3">
                  <Controller
                    name="pan"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        size="small"
                        style={{
                          textTransform: "uppercase",
                        }}
                        label="PAN Number"
                        variant="standard"
                        error={!!errors.pan}
                        helperText={errors.pan?.message}
                      />
                    )}
                  />
                </Col>
                <Col xs="12" md="12" className="mb-3">
                  <Controller
                    name="bankAccountNo"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        size="small"
                        label="Bank Account Number"
                        variant="standard"
                        error={!!errors.bankAccountNo}
                        helperText={errors.bankAccountNo?.message}
                      />
                    )}
                  />
                </Col>

                <Col xs="12" md="12" className="mb-3">
                  <Controller
                    name="bankIfsc"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        size="small"
                        label="IFSC Code"
                        variant="standard"
                        placeholder="Enter IFSC Code"
                        error={!!errors.bankIfsc}
                        helperText={errors.bankIfsc?.message}
                      />
                    )}
                  />
                </Col>

                <div className="d-flex justify-content-between">
                  <Button variant="contained" type="submit">
                    Continue
                  </Button>

                  <Button
                    color="primary"
                    variant="outlined"
                    size="md"
                    onClick={(prev) => setOpenChange(true)}
                  >
                    Change Outlet
                  </Button>
                </div>
              </Row>
            </form>
          </div>
          <div class="signup-image">
            <iframe
              height="400"
              width="400"
              src="https://lottie.host/embed/f1d6f03d-e7aa-450c-9bab-55da54f05ce0/ri4fSo3Myy.json"
            ></iframe>
          </div>
        </div>
      </div>
      {isLoading && <Loader />}
      {popupConfig.status && (
        <ResponcePopup
          type={popupConfig.type}
          title={popupConfig.title}
          message={popupConfig.message}
          isOpen={popupConfig.status}
          toggle={(prev) => setPopupConfig({ ...prev, status: false })}
        />
      )}
      {open && <OtpVerification length={6} onComplete={onComplete} />}
      {openChange && <ChangeOutlet open={openChange} setOpen={setOpenChange} />}
    </div>
  );
};

export default OnBoarding;
