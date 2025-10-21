import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Autocomplete,
  FormControl,
  InputAdornment,
  TextField,
} from "@mui/material";
import { Button, Modal } from "antd";
import { BsArrowLeft } from "react-icons/bs";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Container, Row, Col } from "reactstrap";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import { getState } from "../../../service/Services";
import {
  generateAddress,
  maskAadhaar,
  validateAadhar,
} from "../../../utils/Utility";
import {
  addUser,
  generateOTP,
  UpdateUserInfo,
  validateOTP,
} from "../../../service/authServices";
import Loader from "../../../Components/Loader";
import OtpVerification from "../../../Components/VerifyPin/OtpVerification";
import dayjs from "dayjs";
import ResponsePopup from "../../../Components/Popups/ResponcePopup";
import { jwtDecode } from "jwt-decode";
import mapIcon from "../../../assets/images/maps.svg";
import CustomizedTimeline from "./Timeline";
import MapSelector from "../../../Components/addressSelecter/AddressSelecter";
import UpdateKyc from "./UpdateKyc";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import {
  ArrowForwardIosOutlined,
  ArrowForwardOutlined,
} from "@mui/icons-material";
import { getCommissions } from "../../../service/transection";

// Zod schema for validation
const schema = z.object({
  aadharNo: z
    .string()
    .nonempty("Aadhar number cannot be empty")
    .min(12, "Aadhar number must be 12 digits"), // Adjusted validation
  phoneNumber: z
    .string()
    .nonempty("Mobile number cannot be empty")
    .length(10, "Mobile number must be 10 digits"), // Adjusted validation
  fullName: z.string().nonempty("Full name cannot be empty"),
  emailAddress: z.string().email("Invalid email address").optional(), // Made email optional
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
    .length(6, "Pin code must be 6 digits"), // Adjusted validation
  profile: z.string().nullable().optional(),
  ekycStatus: z.number().nullable().optional(),
  userType: z.string().nonempty("User type cannot be empty"),

  shopName: z.string().nullable().optional(),
  shopAddress: z.string().nullable().optional(),
  shopPinCode: z.string().nullable().optional(),
  shopCity: z.string().nullable().optional(),
  shopState: z.string().nullable().optional(),

  nearLandmark: z.string().nullable().optional(),
  businessNature: z.string().nullable().optional(),
  nearBank: z.string().nullable().optional(),
  businessType: z.string().nullable().optional(),
  friendMobile: z.string().nullable().optional(),
  gstNo: z.string().nullable().optional(),
  adharUdyog: z.string().nullable().optional(),
  shopOwnership: z.string().nullable().optional(),
  optional1: z.any().nullable().optional(),
  optional2: z.any().nullable().optional(),
  optional3: z.any().nullable().optional(),
  optional4: z.any().nullable().optional(),
  commission: z.any().nullable().optional(),
  bankName: z.string().nullable().optional(),
  bankAccount: z.string().nullable().optional(),
  bankIfscCode: z.string().nullable().optional(),
});

const AddUser = () => {
  const [stateOptions, setStateOptions] = useState([]);
  const [open, setOpen] = useState(false);
  const [reqID, setReqID] = useState("");
  const [Loading, setLoading] = useState(false);
  const [profile, setProfile] = useState("");
  const [isEditAdd, setIsEdit] = useState(false);
  const [popupConfig, setPopupConfig] = useState({
    status: false,
    title: "",
    message: "",
    type: "",
  });
  const navigate = useNavigate();
  const location = useLocation();
  let userInfo = location.state?.user || {};
  let isEdit = location.state?.isEdit || false;

  useEffect(() => {
    isEdit = true;
  }, [location]);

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
    defaultValues: {
      ...userInfo,
      dob: dayjs(userInfo.dob),
      aadharNo: maskAadhaar(userInfo.aadharNo),
    },
  });
  const token = localStorage.getItem("token");
  const decodedJwt = jwtDecode(token);
  let userId = decodedJwt.userId;
  const onSubmit = async (data) => {
    debugger;
    try {
      data.aadharNo = data.aadharNo.replace(/\s/g, "");
      data.profile = profile;
      data.dob = dayjs(data.dob);
      const token = localStorage.getItem("token");

      if (token) {
        const decodedJwt = jwtDecode(token);
        data.sponsorId = decodedJwt.userId;
      }
      if (isEdit) {
        if (data.ekycStatus && data.aadharNo.toLowerCase().includes("x")) {
          delete data.aadharNo;
        }
        await UpdateUserInfo(data, userInfo.userUniqueId);
        reset(undefined, { keepErrors: false });
        setPopupConfig({
          status: true,
          title: "Success",
          message: isEdit
            ? "User updated successfully."
            : "User created successfully.",
          type: "succes",
        });
      } else {
        const newUser = await addUser(data);
        userInfo = newUser;
        setIsEdit(true);
      }
    } catch (error) {
      setPopupConfig({
        status: true,
        title: "Error",
        message: error?.response?.data?.message || "Failed to create user.",
        type: "error",
      });
    }
  };

  const { isLoading, error, data } = useQuery({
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

  const {
    isLoading: comIsLoading,
    error: comError,
    data: comData,
    refetch: comRefetch,
  } = useQuery({
    queryKey: ["commissions"],
    queryFn: async () => {
      try {
        const commissions = await getCommissions();
        let uniqueCommissions = new Set();
        let _dataComm = [];
        if (commissions.length > 0) {
          commissions.forEach((op) => {
            if (op?.commName && !uniqueCommissions.has(op.commName)) {
              uniqueCommissions.add(op.commName);
              _dataComm.push(op.commName);
            }
          });
        }
        debugger;
        if (_dataComm.length > 0) {
          return _dataComm;
        }
        return [];
      } catch (error) {
        throw error;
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
    let _aadhar = JSON.parse(JSON.stringify(aadhar));
    _aadhar = _aadhar.replace(/\s/g, "");

    if (!_aadhar) {
      toast.error("Enter aadhar number please.");
      return;
    }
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

  async function valiadateOTP(code) {
    console.log("verifction code", code, reqID);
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

      if (response.status == "error") {
        toast.error(response?.message);
        setPopupConfig({
          status: true,
          title: "Failed",
          message: response?.message || "Failed to add user.",
          type: "error",
        });
        throw new Error(response.message);
      } else {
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
      }
    } catch (err) {
      toast.error(err?.message || err);
      setPopupConfig({
        status: true,
        title: "Failed",
        message: err?.message || "Failed to add user.",
        type: "error",
      });
      setLoading(false);
      setOpen(false);
      throw new Error(err);
    } finally {
      setLoading(false);
      setOpen(false);
    }
  }
  const [curretStep, setCurrentStep] = useState(0);
  const [openLocation, setOpenLocation] = useState(false);
  const [errorsState, setErrorState] = useState([]);

  const onLocationSelect = (location) => {
    setValue("optional1", location.lat);
    setValue("optional2", location.lng);
  };

  let options = userId.toLowerCase().includes("md")
    ? ["distributor", "retailer"]
    : ["retailer"];

  useEffect(() => {
    const stepErrors = [0, 1, 2].filter((step) => {
      if (step === 0) {
        return (
          errors.aadharNo ||
          errors.phoneNumber ||
          errors.fullName ||
          errors.emailAddress ||
          errors.dob ||
          errors.address ||
          errors.state ||
          errors.city ||
          errors.pinCode ||
          errors.userType
        );
      }
      if (step === 1) {
        return (
          errors.shopName ||
          errors.shopAddress ||
          errors.shopPinCode ||
          errors.shopCity ||
          errors.shopState ||
          errors.locationLatitude ||
          errors.locationLongitude ||
          errors.nearLandmark ||
          errors.businessNature ||
          errors.nearBank ||
          errors.businessType ||
          errors.friendMobile ||
          errors.gstNo ||
          errors.adharUdyog ||
          errors.shopOwnership ||
          errors.optional1 ||
          errors.optional2
        );
      }
      if (step === 2) {
        return errors.bankName || errors.bankAccount || errors.bankIfscCode;
      }
      return false;
    });

    setErrorState(stepErrors);
  }, [errors]);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <Button
          type="default"
          size="middle"
          icon={<BsArrowLeft />}
          className="mb-2"
          onClick={() => navigate("/admin/userlist")}
        >
          Back
        </Button>
        {profile && (
          <img
            src={`data:image/jpeg;base64,${profile}`}
            height="100"
            width="100"
            alt="Base64"
          />
        )}
      </div>
      <Container className="recharge__paymentbox" fluid style={{ padding: 20 }}>
        <div
          className="main d-flex"
          style={{
            minHeight: "70vh",
          }}
        >
          <div className="sideScreen" style={{ width: "240px" }}>
            <CustomizedTimeline
              currentStep={curretStep}
              setStep={setCurrentStep}
              errorSteps={errorsState}
            />
          </div>

          <div className="FormContainer" style={{ width: "100%" }}>
            <form onSubmit={handleSubmit(onSubmit)}>
              {curretStep === 0 && (
                <>
                  <Row className="mb-3">
                    <Col md={4}>
                      <Controller
                        name="userType"
                        control={control}
                        defaultValue=""
                        render={({ field }) => (
                          <Autocomplete
                            {...field}
                            options={options ?? []}
                            onChange={(event, newValue) =>
                              field.onChange(newValue)
                            }
                            renderInput={(params) => (
                              <TextField
                                InputLabelProps={{
                                  shrink: true,
                                }}
                                {...params}
                                label="Select User Type"
                                placeholder="Choose an option"
                                variant="outlined"
                                size="small"
                                error={!!errors.userType}
                                helperText={errors.userType?.message}
                              />
                            )}
                          />
                        )}
                      />
                    </Col>

                    <Col md={4}>
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
                        label="Aadhar No."
                        {...register("aadharNo")}
                        fullWidth
                        size="small"
                        name="aadharNo"
                        disabled={getValues("ekycStatus") ? true : false}
                        variant="outlined"
                        placeholder="Enter Aadhar number"
                        onChange={onChange}
                        error={!!errors.aadharNo}
                        helperText={errors.aadharNo?.message}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <Button
                                type="text"
                                color="primary"
                                size="small"
                                onClick={() => generateAadharOtpHandler()}
                              >
                                Verify
                              </Button>
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Col>

                    <Col md={4}>
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
                        label="Mobile No."
                        fullWidth
                        size="small"
                        variant="outlined"
                        type="number"
                        placeholder="Enter mobile number"
                        {...register("phoneNumber")}
                        error={!!errors.phoneNumber}
                        helperText={errors.phoneNumber?.message}
                      />
                    </Col>

                    <Col md={4} className="mt-3">
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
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
                        InputLabelProps={{
                          shrink: true,
                        }}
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
                    <Col md={12} className="mb-3">
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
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
                    <Col md={12}>
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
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
                            {...field}
                            options={stateOptions}
                            isOptionEqualToValue={(option, value) =>
                              option === value
                            }
                            onChange={(event, newValue) =>
                              field.onChange(newValue)
                            }
                            renderInput={(params) => (
                              <TextField
                                InputLabelProps={{
                                  shrink: true,
                                }}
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
                        InputLabelProps={{
                          shrink: true,
                        }}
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
                        InputLabelProps={{
                          shrink: true,
                        }}
                        fullWidth
                        label="Pincode"
                        size="small"
                        type="number"
                        variant="outlined"
                        placeholder="Enter pincode"
                        {...register("pinCode")}
                        error={!!errors.pinCode}
                        helperText={errors.pinCode?.message}
                      />
                    </Col>

                    <Col md={4} className="mt-3">
                      <Controller
                        name="commission"
                        control={control}
                        render={({ field }) => (
                          <Autocomplete
                            {...field}
                            loading={comIsLoading}
                            options={comData ?? []}
                            isOptionEqualToValue={(option, value) =>
                              option === value
                            }
                            onChange={(event, newValue) =>
                              field.onChange(newValue)
                            }
                            renderInput={(params) => (
                              <TextField
                                InputLabelProps={{
                                  shrink: true,
                                }}
                                {...params}
                                label="Commission Plan"
                                placeholder="Choose a commission plan."
                                variant="outlined"
                                size="small"
                                error={!!errors.commision}
                                helperText={errors.commision?.message}
                              />
                            )}
                          />
                        )}
                      />
                    </Col>
                  </Row>
                </>
              )}
              {/* Company Info */}

              {curretStep === 1 && (
                <>
                  <Row className="mb-3">
                    <Col md={6}>
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
                        label="Shop Name"
                        fullWidth
                        size="small"
                        variant="outlined"
                        placeholder="Enter shop name"
                        {...register("shopName")}
                        error={!!errors.shopName}
                        helperText={errors.shopName?.message}
                      />
                    </Col>

                    <Col md={4} className="mb-3">
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
                        label="Friend's Mobile"
                        fullWidth
                        size="small"
                        variant="outlined"
                        placeholder="Enter friend's mobile number"
                        {...register("friendMobile")}
                        error={!!errors.friendMobile}
                        helperText={errors.friendMobile?.message}
                      />
                    </Col>

                    <Col md={4} className="mt-3">
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
                        label="Pincode"
                        fullWidth
                        size="small"
                        variant="outlined"
                        placeholder="Enter shop pincode"
                        {...register("shopPinCode")}
                        error={!!errors.shopPinCode}
                        helperText={errors.shopPinCode?.message}
                      />
                    </Col>

                    <Col md={4} className="mt-3">
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
                        label="City"
                        fullWidth
                        size="small"
                        variant="outlined"
                        placeholder="Enter shop city"
                        {...register("shopCity")}
                        error={!!errors.shopCity}
                        helperText={errors.shopCity?.message}
                      />
                    </Col>

                    <Col md={4} className="mt-3">
                      <Controller
                        name="shopState"
                        control={control}
                        render={({ field }) => (
                          <Autocomplete
                            {...field}
                            options={stateOptions}
                            isOptionEqualToValue={(option, value) =>
                              option === value
                            }
                            onChange={(event, newValue) =>
                              field.onChange(newValue)
                            }
                            renderInput={(params) => (
                              <TextField
                                InputLabelProps={{
                                  shrink: true,
                                }}
                                {...params}
                                label="Select State"
                                placeholder="Choose a state"
                                variant="outlined"
                                size="small"
                                error={!!errors.shopState}
                                helperText={errors.shopState?.message}
                              />
                            )}
                          />
                        )}
                      />
                    </Col>
                  </Row>

                  <Row className="mb-3 mt-3">
                    <Col md={4} className="mb-3">
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
                        label="Latitude"
                        fullWidth
                        size="small"
                        variant="outlined"
                        placeholder="Enter latitude"
                        type="number"
                        {...register("locationLatitude")}
                        error={!!errors.locationLatitude}
                        helperText={errors.locationLatitude?.message}
                      />
                    </Col>

                    <Col md={4} className="mb-3">
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
                        label="Longitude"
                        fullWidth
                        size="small"
                        variant="outlined"
                        placeholder="Enter longitude"
                        type="number"
                        {...register("locationLongitude")}
                        error={!!errors.locationLongitude}
                        helperText={errors.locationLongitude?.message}
                      />
                    </Col>

                    <Col md={4} className="mb-3">
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
                        label="Near Landmark"
                        fullWidth
                        size="small"
                        variant="outlined"
                        placeholder="Enter near landmark"
                        {...register("nearLandmark")}
                        error={!!errors.nearLandmark}
                        helperText={errors.nearLandmark?.message}
                      />
                    </Col>

                    <Col md={4} className="mb-3">
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
                        label="Business Nature"
                        fullWidth
                        size="small"
                        variant="outlined"
                        placeholder="Enter business nature"
                        {...register("businessNature")}
                        error={!!errors.businessNature}
                        helperText={errors.businessNature?.message}
                      />
                    </Col>

                    <Col md={4} className="mb-3">
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
                        label="Business Type"
                        fullWidth
                        size="small"
                        variant="outlined"
                        placeholder="Enter business type"
                        {...register("businessType")}
                        error={!!errors.businessType}
                        helperText={errors.businessType?.message}
                      />
                    </Col>

                    <Col md={4} className="mb-3">
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
                        label="Near Bank"
                        fullWidth
                        size="small"
                        variant="outlined"
                        placeholder="Enter near bank"
                        {...register("nearBank")}
                        error={!!errors.nearBank}
                        helperText={errors.nearBank?.message}
                      />
                    </Col>

                    <Col md={4} className="mb-3">
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
                        label="Shop Ownership"
                        fullWidth
                        size="small"
                        variant="outlined"
                        placeholder="Enter shop ownership details"
                        {...register("shopOwnership")}
                        error={!!errors.shopOwnership}
                        helperText={errors.shopOwnership?.message}
                      />
                    </Col>

                    <Col md={4} className="mb-3">
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
                        label="GST No"
                        fullWidth
                        size="small"
                        variant="outlined"
                        placeholder="Enter GST number"
                        {...register("gstNo")}
                        error={!!errors.gstNo}
                        helperText={errors.gstNo?.message}
                      />
                    </Col>

                    <Col md={4} className="mb-3">
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
                        label="Aadhar Udyog"
                        fullWidth
                        size="small"
                        variant="outlined"
                        placeholder="Enter Aadhar Udyog number"
                        {...register("adharUdyog")}
                        error={!!errors.adharUdyog}
                        helperText={errors.adharUdyog?.message}
                      />
                    </Col>
                  </Row>

                  <Row className="mb-4">
                    <Col md={12}>
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
                        label="Shop Address"
                        fullWidth
                        size="small"
                        variant="outlined"
                        placeholder="Enter shop address"
                        {...register("shopAddress")}
                        error={!!errors.shopAddress}
                        helperText={errors.shopAddress?.message}
                      />
                    </Col>
                  </Row>

                  <Row>
                    <Col md={4} className="mb-3">
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
                        label="latitute"
                        fullWidth
                        size="small"
                        variant="outlined"
                        placeholder="Enter latitute"
                        {...register("optional1")}
                        error={!!errors.optional1}
                        helperText={errors.optional1?.message}
                      />
                    </Col>

                    <Col md={4} className="mb-3">
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
                        label="longitute"
                        fullWidth
                        size="small"
                        variant="outlined"
                        placeholder="Enter longitute"
                        {...register("optional2")}
                        error={!!errors.optional2}
                        helperText={errors.optional2?.message}
                      />
                    </Col>

                    <Col md={4} className="mb-3">
                      <Button
                        className=""
                        onClick={() => setOpenLocation(true)}
                      >
                        <img src={mapIcon} alt="" height={20} width={20} /> Get
                        Location
                      </Button>
                    </Col>
                  </Row>
                </>
              )}

              {/* end company info */}

              {/* bank info */}

              {curretStep === 2 && (
                <>
                  <Row className="mb-3">
                    <Col md={4} className="mt-3">
                      <TextField
                        InputLabelProps={{
                          shrink: true,
                        }}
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
                        InputLabelProps={{
                          shrink: true,
                        }}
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
                        InputLabelProps={{
                          shrink: true,
                        }}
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
                </>
              )}

              {/* end bank info */}

              {curretStep != 3 && (
                <div className="d-flex justify-content-between ">
                  {isEdit ? (
                    <Button type="primary" htmlType="submit" className="mt-3">
                      Edit
                    </Button>
                  ) : (
                    <Button type="primary" htmlType="submit" className="mt-3">
                      Submit
                    </Button>
                  )}

                  <Button
                    icon={<ArrowForwardOutlined />}
                    disabled={curretStep === 2 && !userInfo?.userUniqueId}
                    iconPosition="end"
                    type="primary"
                    onClick={() => setCurrentStep(curretStep + 1)}
                    className="mt-3"
                  >
                    Next
                  </Button>
                </div>
              )}
            </form>
            {curretStep === 3 && (
              <>
                {userInfo?.userUniqueId ? (
                  <UpdateKyc id={userInfo?.userUniqueId} />
                ) : (
                  <span>PLease create user before kyc.</span>
                )}
              </>
            )}
          </div>
        </div>
        <Modal
          title={<p>Location</p>}
          width={1200}
          open={openLocation}
          onCancel={() => setOpenLocation(false)}
          onOk={() => setOpenLocation(false)}
        >
          <MapSelector onLocationSelect={onLocationSelect} />
        </Modal>
        {Loading && <Loader />}
        {open && (
          <OtpVerification
            length={6}
            onComplete={valiadateOTP}
            setOpen={setOpen}
          />
        )}
        {popupConfig.status && (
          <ResponsePopup
            type={popupConfig.type}
            title={popupConfig.title}
            message={popupConfig.message}
            isOpen={popupConfig.status}
            toggle={
              popupConfig.type == "succes"
                ? (prev) => {
                    setPopupConfig({ ...prev, status: false });
                    navigate("/admin/userlist");
                  }
                : (prev) => setPopupConfig({ ...prev, status: false })
            }
          />
        )}
      </Container>
    </div>
  );
};

export default AddUser;
