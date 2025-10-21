import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "antd";
import { BsArrowLeft } from "react-icons/bs";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Container, Row, Col } from "reactstrap";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import { getState } from "../../../service/Services";
import {
  generateOTP,
  validateOTP,
  getUserWithId,
  UpdateUserInfo,
} from "../../../service/authServices";
import Loader from "../../../Components/Loader";
import OtpVerification from "../../../Components/VerifyPin/OtpVerification";
import dayjs from "dayjs";
import ResponsePopup from "../../../Components/Popups/ResponcePopup";
import { jwtDecode } from "jwt-decode";
import { Autocomplete, InputAdornment, TextField } from "@mui/material";
import { generateAddress, validateAadhar } from "../../../utils/Utility";

// Zod schema for validation
const schema = z.object({
  bankName: z.string().nullable().optional(),
  bankAccount: z.string().nullable().optional(),
  bankIfscCode: z.string().nullable().optional(),

});

const UpdateBank = () => {
  const [stateOptions, setStateOptions] = useState([]);
  const [open, setOpen] = useState(false);
  const [reqID, setReqID] = useState("");
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState("");
  const [popupConfig, setPopupConfig] = useState({
    status: false,
    title: "",
    message: "",
    type: "",
  });
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    setValue,
    getValues,
    setError,
    reset,
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });
  const token = localStorage.getItem("token");

  const { userId } = jwtDecode(token);
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);

        const userData = await getUserWithId(userId);
        console.log(userData);

        if (userData) {
          
          Object.entries(userData).forEach(([key, value]) => {
           
              setValue(key, value);
            
          });
        }
      } catch (error) {
        toast.error("Failed to fetch user data.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [userId, setValue]);

  const onSubmit = async (data) => {
    try {
      
      const token = localStorage.getItem("token");

      const { userId } = jwtDecode(token);

      await UpdateUserInfo(data, userId);
    
      setPopupConfig({
        status: true,
        title: "Success",
        message: "User updated successfully.",
        type: "success",
      });
    } catch (error) {
      setPopupConfig({
        status: true,
        title: "Error",
        message: error?.response?.data?.message || "Failed to update user.",
        type: "error",
      });
    }
  };

  const {
    isLoading,
    error,
    data: stateData,
  } = useQuery({
    queryKey: ["states"],
    queryFn: async () => {
      try {
        const response = await getState();
        const formattedStates = response.states || [];
        setStateOptions(formattedStates);
        return formattedStates;
      } catch (error) {
        toast.error("Something went wrong!");
      }
    },
    refetchOnWindowFocus: false,
  });

  const onChange = (e) => {
    const numericValue = e.target.value.replace(/\D/g, "");
    const formattedValue = numericValue.match(/.{1,4}/g)?.join(" ") || "";
    setValue("aadharNo", formattedValue);
  };

  async function generateAadharOtpHandler() {
    let aadhar = getValues("aadharNo");
    if (!aadhar) {
      toast.error("Enter aadhar number please.");
      return;
    }
    let _aadhar = aadhar.replace(/\s/g, "");

    try {
      if (validateAadhar(_aadhar)) {
        setLoading(true);
        const response = await generateOTP(_aadhar);
        setReqID(response.request_id);
        setOpen(true);
      } else {
        setOpen(false);
        toast.error("Invalid Aadhar");
      }
    } catch (error) {
      setOpen(false);
      toast.error("Invalid Aadhar");
    } finally {
      setLoading(false);
    }
  }

  async function validateOTPHandler(code) {
    try {
      setLoading(true);
      const response = await validateOTP(code, reqID.toString());
      const address = generateAddress(response);
      setProfile(response.data.profile_image);
      
      const aadharData = {
        address: address,
        fullName: response.data.full_name,
        fatherName: response.data.care_of.split(":")[1],
        pinCode: response.data.zip,
        city: response.data.address.po,
        state: response.data.address.state,
        DOB: response.data.dob,
      };

      if (aadharData) {
        setValue("ekycStatus", 1);
        Object.entries(aadharData).forEach(([key, value]) => {
          setValue(key, value);
        });
        setValue("dob", dayjs(aadharData.DOB));
      } else {
        setValue("ekycStatus", 0);
      }

      setOpen(false);
      setLoading(false);
    } catch (err) {
      toast.error(err?.message || "Failed to verify OTP");
      setLoading(false);
      setOpen(false);
    }
  }

  return (
    <div>
    <div className=""><h5>Update Profile</h5></div>
      
      <Container className="recharge__paymentbox" fluid>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Row className="mb-3">
        
            <Col md={4} className="mt-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                fullWidth
                label="Bank Name"
                size="small"
                variant="outlined"
                placeholder="Enter bank Name"
                {...register("bankName")}
                error={!!errors.bankName}
                helperText={errors.bankName?.message}
              />
            </Col>
            <Col md={4} className="mt-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                fullWidth
                label="Account Number"
                size="small"
                variant="outlined"
                placeholder="Enter Account Number"
                {...register("bankAccount")}
                error={!!errors.bankAccount}
                helperText={errors.bankAccount?.message}
              />
            </Col>
            <Col md={4} className="mt-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                fullWidth
                label="Bank Ifsc Code"
                size="small"
                variant="outlined"
                placeholder="Enter Bank Ifsc Code"
                {...register("bankIfscCode")}
                error={!!errors.bankIfscCode}
                helperText={errors.bankIfscCode?.message}
              />
            </Col>
          </Row>

          <Button type="primary" htmlType="submit" className="mt-3">
            Update
          </Button>
        </form>
        {loading && <Loader />}
        {open && <OtpVerification length={6} onComplete={validateOTPHandler} />}
        {popupConfig.status && (
          <ResponsePopup
            type={popupConfig.type}
            title={popupConfig.title}
            message={popupConfig.message}
            isOpen={popupConfig.status}
            toggle={
              (prev) => setPopupConfig({ ...prev, status: false })
            }
          />
        )}
      </Container>
    </div>
  );
};

export default UpdateBank;
