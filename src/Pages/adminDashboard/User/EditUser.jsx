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
import {
  Autocomplete,
  FormControl,
  InputAdornment,
  TextField,
} from "@mui/material";
import {
  generateAddress,
  maskAadhaar,
  validateAadhar,
} from "../../../utils/Utility";
import { Verified } from "@mui/icons-material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

// Zod schema for validation
const schema = z.object({
  aadharNo: z
    .string()
    .nonempty("Aadhar number cannot be empty")
    .min(12, "Aadhar number must be 12 digits")
    .max(14, "Aadhar number must be 12 digits"),

  phoneNumber: z
    .string()
    .nonempty("Mobile number cannot be empty")
    .length(10, "Mobile number must be 10 digits"),
  fullName: z.string().nonempty("Full name cannot be empty"),
  emailAddress: z.string().email("Invalid email address").optional(),
  dob: z
    .custom((value) => dayjs(value).isValid(), {
      message: "Invalid date format",
    })
    .refine((value) => dayjs(value).isBefore(dayjs()), {
      message: "Date of Birth cannot be in the future",
    })
    .refine((value) => dayjs(value).isAfter(dayjs("1920-01-01")), {
      message: "Date of Birth cannot be before January 1, 1920",
    }),
  address: z.string().nonempty("Address cannot be empty"),
  state: z.string().nonempty("State cannot be empty"),
  city: z.string().nonempty("City cannot be empty"),
  pinCode: z
    .string()
    .nonempty("Pin code cannot be empty")
    .length(6, "Pin code must be 6 digits"),
  profile: z.string().nullable().optional(),
  ekycStatus: z.number().nullable().optional(),
  whatsappNo: z.string().nullable().optional(),
  bankName: z.string().nullable().optional(),
  bankAccount: z.string().nullable().optional(),
  bankIfscCode: z.string().nullable().optional(),
});

const EditUser = () => {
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
          setProfile(userData.profile);
          Object.entries(userData).forEach(([key, value]) => {
            if (key === "dob") {
              setValue(key, dayjs(value));
            } else {
              setValue(key, value);
            }
          });
          setValue("aadharNo", maskAadhaar(userData.aadharNo));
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
      if (data.ekycStatus && data.aadharNo.toLowerCase().includes("x")) {
        delete data.aadharNo;
      } else {
        data.aadharNo = data.aadharNo.replace(/\s/g, "");
        data.profile = profile;
      }
      data.dob = dayjs(data.dob);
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
  const [maskAadhar, setMaskAadhar] = useState("");
  const onChange = (e) => {
    const numericValue = e.target.value.replace(/\D/g, "");
    setValue("aadharNo", numericValue);
    //setMaskAadhar(maskAadhaar(numericValue))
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
      setProfile(response.response.data.profile_image);

      const aadharData = {
        address: address,
        fullName: response.response.data.full_name,
        fatherName: response.response.data.care_of.split(":")[1],
        pinCode: response.response.data.zip,
        city: response.response.data.address.po,
        state: response.response.data.address.state,
        DOB: response.response.data.dob,
      };
      if (aadharData) {
        const age = dayjs().diff(dayjs(aadharData.DOB), "year");
        if (age < 18) {
          setValue("ekycStatus", 0);
          toast.error("User must be at least 18 years old.");
          setOpen(false);
          setLoading(false);
          return;
        }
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
      <div className="">
        <h5>Update Profile</h5>
      </div>
      <div className="d-flex justify-content-end align-items-center mb-2">
        {profile && (
          <img
            src={`data:image/jpeg;base64,${profile}`}
            height="100"
            width="100"
            alt="Base64"
          />
        )}
      </div>
      <Container className="recharge__paymentbox" fluid>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Row className="mb-3">
            <Col md={6}>
              <TextField
                InputLabelProps={{ shrink: true }}
                label="Aadhar No."
                disabled={getValues("ekycStatus") == "1" ? true : false}
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Enter Aadhar number"
                {...register("aadharNo")}
                error={!!errors.aadharNo}
                helperText={errors.aadharNo?.message}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      {getValues("ekycStatus") == "1" ? (
                        <Verified color="success" fontSize="medium" />
                      ) : (
                        ""
                      )}
                      <Button
                        type="text"
                        color="primary"
                        size="small"
                        disabled={getValues("ekycStatus") == "1" ? true : false}
                        onClick={() => generateAadharOtpHandler()}
                      >
                        Verify
                      </Button>
                    </InputAdornment>
                  ),
                }}
              />
            </Col>

            <Col md={6}>
              <TextField
                disabled
                InputLabelProps={{ shrink: true }}
                label="Mobile No."
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Enter mobile number"
                {...register("phoneNumber")}
                error={!!errors.phoneNumber}
                helperText={errors.phoneNumber?.message}
              />
            </Col>

            <Col md={4} className="mt-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                label="Full Name"
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Enter full name"
                {...register("fullName")}
                error={!!errors.fullName}
                helperText={errors.fullName?.message}
              />
            </Col>

            <Col md={4} className="mt-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                label="Father's Name"
                size="small"
                fullWidth
                variant="outlined"
                placeholder="Enter father's name"
                {...register("fatherName")}
                error={!!errors.fatherName}
                helperText={errors.fatherName?.message}
              />
            </Col>

            <Col md={4} className="mt-3">
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <FormControl fullWidth className="bg-white">
                  <Controller
                    control={control}
                    name="dob"
                    rules={{ required: "Date of Birth is required" }}
                    render={({ field }) => (
                      <DatePicker
                        label="Date of Birth"
                        size="small"
                        variant="outlined"
                        value={field.value}
                        inputRef={field.ref}
                        format="DD/MM/YYYY"
                        onChange={(date) => field.onChange(date)}
                        slotProps={{
                          textField: {
                            error: !!errors.dob,
                            helperText: errors.dob?.message,
                          },
                        }}
                        sx={{
                          "& .MuiInputBase-root": {
                            height: 40,
                          },
                        }}
                      />
                    )}
                  />
                </FormControl>
              </LocalizationProvider>
            </Col>
          </Row>

          <Row className="mb-3 mt-3">
            <Col md={6} className="mb-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                fullWidth
                label="Email Address"
                multiline
                size="small"
                variant="outlined"
                placeholder="Enter email address"
                {...register("emailAddress")}
                error={!!errors.emailAddress}
                helperText={errors.emailAddress?.message}
              />
            </Col>
            <Col md={6} className="mb-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                fullWidth
                label="Whatsapp Number"
                multiline
                size="small"
                variant="outlined"
                placeholder="Enter Whatsapp Number"
                {...register("whatsappNo")}
                error={!!errors.whatsappNo}
                helperText={errors.whatsappNo?.message}
              />
            </Col>
            <Col md={12}>
              <TextField
                InputLabelProps={{ shrink: true }}
                fullWidth
                label="Address"
                multiline
                size="small"
                variant="outlined"
                placeholder="Enter address"
                {...register("address")}
                error={!!errors.address}
                helperText={errors.address?.message}
              />
            </Col>

            <Col md={4} className="mt-3">
              <Controller
                name="state"
                control={control}
                defaultValue=""
                render={({ field }) => (
                  <Autocomplete
                    InputLabelProps={{ shrink: true }}
                    {...field}
                    options={stateOptions}
                    isOptionEqualToValue={(option, value) => option === value}
                    onChange={(event, newValue) => field.onChange(newValue)}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Select State"
                        placeholder="Choose a state"
                        variant="outlined"
                        size="small"
                        error={!!errors.state}
                        helperText={errors.state?.message}
                      />
                    )}
                  />
                )}
              />
            </Col>

            <Col md={4} className="mt-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                fullWidth
                label="City"
                size="small"
                variant="outlined"
                placeholder="Enter city"
                {...register("city")}
                error={!!errors.city}
                helperText={errors.city?.message}
              />
            </Col>

            <Col md={4} className="mt-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                fullWidth
                label="Pincode"
                size="small"
                variant="outlined"
                placeholder="Enter pincode"
                {...register("pinCode")}
                error={!!errors.pinCode}
                helperText={errors.pinCode?.message}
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
            toggle={(prev) => setPopupConfig({ ...prev, status: false })}
          />
        )}
      </Container>
    </div>
  );
};

export default EditUser;
