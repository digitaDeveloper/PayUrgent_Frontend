import React, { useState } from "react";
import AadhaarAuthPopup from "../../Auth/Auth2FA";
import { Col, Container, Row } from "reactstrap";
import {
  Autocomplete,
  Box,
  CircularProgress,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import Loader from "../../../Components/Loader";
import BasicTable from "../../../Components/BasicTable/BasicTable";
import { Button, Radio, Tag } from "antd";
import { Button as MuiButton } from "@mui/material";
import ResponsePopup from "../../../Components/Popups/ResponcePopup";
import OtpVerification from "../../../Components/VerifyPin/OtpVerification";
import { useQuery } from "@tanstack/react-query";
import { getBankList } from "../../../service/Services";
import { apiUrl } from "../../../utils/constant";
import bank from "../../../assets/images/bank.png";
import { toast } from "react-toastify";
import { PieChart } from "@mui/x-charts";
import { label } from "yet-another-react-lightbox";
import api from "../../../service/axios/api";
import { useLocation } from "react-router-dom";
import {
  filterOperaterByAmount,
  getUserLocation,
} from "../../../utils/Utility";
import { Flat } from "@alptugidin/react-circular-progress-bar";
import ConfirmDetails from "../../../Components/ConfirmDetails.jsx/ConfirmDetails";
import RecentTransection from "../../../Components/BasicTable/RecentTransection";
import PinInput from "../../../Components/VerifyPin/VerifyPin";
import Money2FA from "../../Auth/Money2FA";
import Receipt from "../../../Components/Receipt/Receipts";

const InstantPayTransfer = ({ outletId }) => {
  const [loading, setLoading] = useState(false);
  const [isRegistred, setIsRegistered] = useState(null);
  const [remitterInfo, setRemitterInfo] = useState(null);
  const [openPin, setOpenPin] = useState(false);
  const [otpResp, setOtpResp] = useState(null);
  const [openOtp, setOpenOtp] = useState(false);
  const [openKyc, setOpenKyc] = useState(false);
  const [openRegOtp, setOpenRegOtp] = useState(false);
  const [openTxnOtp, setOpenTxnOtp] = useState(false);

  const [selectOptions, setSelectOptions] = useState("AB");
  const { state } = useLocation();
  const [details, setDetails] = useState({
    OutletId: outletId,
    service: state.activeService,
    transferMode: "IMPS",
  });

  const [confirmDetails, setConfirmDetails] = useState(false);
  const toggleConfirmDetails = () => {
    if (!details.accountNumber)
      return toast.error("Please enter a account number.");
    if (!details.ifsc) return toast.error("Please enter a ifsc.");
    if (!details.firstName) return toast.error("Please enter a full name.");
    setConfirmDetails(!confirmDetails);
  };
  function handleAutoFillDetails(info) {
    const {
      id: beneficiaryId,
      name: firstName,
      account: accountNumber,
      ifsc: ifsc,
      bank,
      beneficiaryMobileNumber,
    } = info;
    setDetails((prev) => ({
      ...prev,
      beneficiaryId,
      firstName,
      accountNumber,
      ifsc,
      beneficiaryMobileNumber,
    }));
    setSelectOptions("FT");
  }

  const [popupConfig, setPopupConfig] = useState({
    status: false,
    title: "",
    message: "",
    type: "",
  });

  const [receiptConfig, setReceiptConfig] = useState({
    open: false,
    title: "",
    message: "",
    details: [],
  });

  const {
    isLoading: bankLoading,
    error: BankError,
    data: bankList,
  } = useQuery({
    queryKey: ["Banks"],
    queryFn: async () => {
      try {
        const response = await getBankList();

        return response;
      } catch (error) {
        throw error;
      }
    },
    refetchOnWindowFocus: false,
  });
  if (BankError) return toast.error("Unable to fetch banks.");

  const handleChange = (event) => {
    const { name, value } = event.target;
    debugger;
    if (name === "mobile" && value.length > 10) return;
    if (name === "aadhar_no" && value.length > 12) return;

    setDetails((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "mobile" && value.length === 10) {
      handleRemitterProfile(value);
    }
  };

  async function handleRemitterProfile(value) {
    if (!value) return toast.error("Please enter a mobile number.");
    try {
      setLoading(true);
      const result = await api.post(`/money/check_remitter_profile`, {
        ...details,
        mobile: value,
      });
      if (result.data.status == "RNF") {
        window.globalVariable = {
          wadhKey: result.data.response.data.pidOptionWadh, // Replace with your desired key-value pairs
        };
        setDetails((prev) => ({
          ...prev,
          ...result.data.response.data,
        }));
        setIsRegistered(false);
      } else {
        setRemitterInfo(result.data.response.data);
        setIsRegistered(true);
      }
    } catch (error) {
      console.error("An error occurred:", error);
      if (error.response.status === 400) {
        setIsRegistered(false);
      } else {
        toast.error("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleRemitterRegistration() {
    if (!details.mobile) return toast.error("Please enter a mobile number.");
    if (!details.aadhar_no) return toast.error("Please enter a aadhar number.");

    try {
      setLoading(true);

      const result = await api.post(`/money/create-remitter`, { ...details });

      setPopupConfig({
        status: true,
        title: "OTP Sent",
        message: `OTP sent to remitter mobile number XXXXXXX${details.mobile.slice(
          -3
        )}`,
        type: "success",
      });
      setOtpResp(result.data.response);
      setOpenOtp(true);
    } catch (error) {
      console.error("An error occurred:", error);
      if (error.response.status === 400) {
        setPopupConfig({
          status: true,
          title: "Failed",
          message:
            error?.response?.data?.message ||
            "Unable to create remitter. please try again later.",
          type: "error",
        });
        setIsRegistered(null);
        setDetails({
          OutletId: outletId,
          service: state.activeService,
          transferMode: "IMPS",
          mobile: "",
        });
      } else {
        setPopupConfig({
          status: true,
          title: "Failed",
          message: "Unable to create remitter. please try again later.",
          type: "error",
        });
        setDetails({
          OutletId: outletId,
          service: state.activeService,
          transferMode: "IMPS",
          mobile: "",
        });
        setIsRegistered(null);
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleBeneficiaryRegistration() {
    if (!details.accountNumber)
      return toast.error("Please enter a account number.");
    if (!details.mobile) return toast.error("Please enter a mobile number.");

    if (!details.ifsc) return toast.error("Please enter a ifsc.");
    if (!details.firstName) return toast.error("Please enter a full name.");

    try {
      setLoading(true);

      const result = await api.post(`/money/create_beneficiary`, {
        ...details,
      });
      if (result.data.status == "OTP") {
        setPopupConfig({
          status: true,
          title: "OTP SEND",
          message: "Otp send to beneficiary mobile number successfully.",
          type: "success",
        });

        setOtpResp({
          otpRefKey: result.data.response.referenceKey,
          beneficiaryId: result.data.response.beneficiaryId,
        });
        setOpenRegOtp(true);
      } else {
        setPopupConfig({
          status: true,
          title: "Beneficiary Added",
          message: "Beneficiary Added Successfully.",
          type: "success",
        });
        handleAutoFillDetails(result.data.response.data);
        setRemitterInfo((prev) => ({
          ...prev,
          beneficiaries: [
            ...remitterInfo.beneficiaries,
            result.data.response.data,
          ],
        }));
        setSelectOptions("FT");
      }
    } catch (error) {
      if (error.response.status === 400) {
        setIsRegistered(null);
      } else {
        setPopupConfig({
          status: true,
          title: "Failed",
          message:
            error?.response?.data?.message ||
            "Unable to create remitter. please try again later.",
          type: "error",
        });
      }
    } finally {
      setLoading(false);
    }
  }
  async function handleVerifyBene(otp) {
    try {
      const result = await api.post(`/money/verify_beneficiary`, {
        ...otpResp,
        otp,
        OutletId: details.OutletId,
        mobile: details.mobile,
        ...details,
      });
      setOpenRegOtp(false);
      setOtpResp(null);
      setDetails({
        OutletId: outletId,
        service: state.activeService,
        transferMode: "IMPS",
        mobile: details.mobile,
      });
      setPopupConfig({
        status: true,
        title: "Beneficiary Added",
        message: "Beneficiary Added Successfully.",
        type: "success",
      });
      await handleRemitterProfile(details.mobile);
    } catch (error) {
      setPopupConfig({
        status: true,
        title: "Error",
        message: error?.response?.data?.message || "Invalid Otp.",
        type: "error",
      });
    } finally {
      setOpenOtp(false);
    }
  }

  async function verifyBank() {
    setLoading(true);
    try {
      const location = await getUserLocation();
      const result = await api.post(`/common/portal-instantBankVerify`, {
        ...details,
        fundCode: state.categories[0].fund,
        opCode: 488,
        ...location,
        bankIfsc: details.ifsc,
      });
      handleChange({
        target: {
          name: "firstName",
          value: result.data.name,
        },
      });
    } catch (error) {
      console.error("An error occurred:", error);
      if (error.response.status === 400) {
        setIsRegistered(false);
      } else {
        setPopupConfig({
          status: true,
          title: "Failed",
          message:
            error?.response?.data?.message ||
            "Unable to transfer money. please try again later.",
          type: "error",
        });
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleGenerateTxnOtp() {
    if (!details.mobile)
      return toast.error("Please enter a remitter mobile number.");
    if (!details.transferAmount)
      return toast.error("Please enter transfer amount.");

    try {
      const result = await api.post(`/money/instantpay_tranx_otp`, {
        OutletId: details.OutletId,
        mobileNumber: details.mobile,
        amount: details.transferAmount,
        referenceKey: remitterInfo.referenceKey,
      });
      setOpenTxnOtp(true);
      setOtpResp({
        otpRefKey: result.data.referenceKey,
      });
      setPopupConfig({
        status: true,
        title: "OTP SENT",
        message: "Otp send remitter number successfully.",
        type: "success",
      });
    } catch (err) {
      setPopupConfig({
        status: true,
        title: "Error",
        message: "Unable to send Otp.",
        type: "error",
      });
    } finally {
      setOpenOtp(false);
    }
  }

  async function handleFundTransfer(otp) {
    setOpenPin(false);
    setOpenTxnOtp(false);

    try {
      if (details.transferAmount < 100)
        return toast.error("Minumum transfer amount is 100.");
      setLoading(true);
      const location = await getUserLocation();
      const result = await api.post(`/money/fund-transfer`, {
        ...details,
        fundCode: state.categories.filter((a) => a.id == state.active)[0].fund,
        opCode: filterOperaterByAmount(
          state.categories,
          state.active,
          details.transferAmount
        ),
        ...location,
        otp: otp,
        ...otpResp,
        reqType: "Instantpay",
      });

      setReceiptConfig({
        open: true,
        title: "Money Transfered Successfully",
        status:
          result.data?.status.toLowerCase() == "failed"
            ? "error"
            : result.data?.status.toLowerCase(),
        message: result?.data?.message || "Money Transfered successfully.",
        details: [
          { title: "Transaction ID", value: result.data?.tranxId || "" },
          { title: "Bank Ref ID", value: result.data?.bankRefId | "" },
          { title: "Order Type", value: "Money Transfer" },
          { title: "Order Amount", value: details.transferAmount },
        ],
      });

      setDetails({
        OutletId: outletId,
        service: state.activeService,
        transferMode: "IMPS",
      });
      setRemitterInfo(null);
      setIsRegistered(null);
    } catch (error) {
      if (error.response.status === 400) {
        setIsRegistered(false);
      } else {
        setPopupConfig({
          status: true,
          title: "Failed",
          message:
            error?.response?.data?.message ||
            "Unable to transfer money. please try again later.",
          type: "error",
        });
      }
    } finally {
      setLoading(false);
    }
  }

  async function onComplete(otp) {
    debugger;
    try {
      const result = await api.post(`/money/vaildate_otp`, {
        ...otpResp,
        otp,
        OutletId: details.OutletId,
        mobileNumber: details.mobile,
      });
      setOpenOtp(false);
      setOtpResp(null);
      setDetails((prev) => ({
        ...prev,
        ...result.data.response.data,
      }));

      //setRemitterInfo(result.data.response.data);
      setOpenKyc(true);
      setIsRegistered(true);
      setPopupConfig({
        status: true,
        title: "Registration Successfull",
        message: "Mobile validated successfully please proceed for kyc.",
        type: "success",
      });
    } catch {
      setPopupConfig({
        status: true,
        title: "Error",
        message: "Invalid Otp.",
        type: "error",
      });
    } finally {
      setOpenOtp(false);
    }
  }

  function handleTranferClick(params) {
    handleAutoFillDetails({
      ...params,
      beneficiaryMobileNumber: params.beneficiaryMobileNumber,
    });
  }

  async function handleKyc(data) {
    debugger;
    try {
      const location = await getUserLocation();
      const result = await api.post("/money/instantpay_kyc", {
        ...details,
        ...location,
        mobileNumber: details.mobile,
        biomatricData: data,
      });

      setPopupConfig({
        status: true,
        title: "KYC Successfull",
        message: `Kyc verfied successfully.`,
        type: "success",
      });
      setOpenKyc(false);
      setDetails({
        OutletId: outletId,
        service: state.activeService,
        transferMode: "IMPS",
        mobile: details.mobile,
      });

      await handleRemitterProfile(details.mobile);
    } catch (error) {
      setPopupConfig({
        status: true,
        title: "Failed",
        message:
          error?.response?.data?.status ||
          error?.response?.data?.status ||
          "Unable to perform kyc. please try again later.",
        type: "error",
      });
    }
  }

  const columns = [
    {
      accessorKey: "name",
      header: "Beneficiary Name",
    },
    {
      accessorKey: "account",
      header: "Account",
    },
    {
      accessorKey: "ifsc",
      header: "Ifsc",
    },
    {
      accessorKey: "bank",
      header: "Bank",
    },
    {
      accessorKey: "Action",
      header: "Action",
      cell: (row) => {
        return (
          <Button
            type="primary"
            onClick={() => handleTranferClick(row.row.original)}
          >
            Transfer
          </Button>
        );
      },
    },
  ];

  const totalLimit = remitterInfo?.limitDetails?.maximumDailyLimit;
  const usedLimit = remitterInfo?.limitDetails?.consumedDailyLimit;
  const remainingLimit = totalLimit - usedLimit;
  const consumedLimitPercentage = (usedLimit / totalLimit) * 100;

  // Data for Doughnut Chart
  const data = [
    { name: "Used Limit", value: usedLimit, color: "red" },
    { name: "Remaining Limit", value: remainingLimit, color: "green" },
  ];
  return (
    <div>
      <Container fluid>
        <Row>
          <div
            className="col-xxl-4 col-xl-8 col-lg-8 col-md-6"
            style={{ paddingLeft: 0 }}
          >
            <div className="recharge__paymentbox p-4">
              <Row>
                <h5>Money Transfer</h5>
              </Row>

              <Row>
                <Box
                  sx={{ width: "100%", position: "relative", display: "flex" }}
                >
                  <Box style={{ width: "80%" }}>
                    <TextField
                      id="mobile-number"
                      type="text"
                      size="small"
                      name="mobile"
                      className="customButton"
                      label="Mobile Number"
                      variant="standard"
                      fullWidth
                      margin="normal"
                      value={details.mobile}
                      InputLabelProps={{ shrink: details.mobile }}
                      onChange={handleChange}
                    />

                    {remitterInfo && (
                      <>
                        <Box
                          display="flex"
                          alignItems="center"
                          justifyContent="space-between"
                        >
                          <Typography
                            variant="caption"
                            sx={{
                              fontSize: "0.75rem",
                              color: "green",
                              display: "block",
                              marginTop: "4px",
                            }}
                          >
                            {remitterInfo.firstName} {remitterInfo?.lastName}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{ fontSize: "0.75rem", color: "green" }}
                          >
                            Limit: ₹{remainingLimit}
                          </Typography>
                        </Box>
                      </>
                    )}
                  </Box>

                  {remitterInfo && (
                    <Box style={{ width: "20%" }}>
                      <Box>
                        <Flat
                          showValue={true}
                          showMiniCircle={true}
                          range={{ from: 0, to: totalLimit }}
                          progress={usedLimit}
                          sign={{ value: "₹", position: "start" }}
                          text={"Used Limit"}
                          sx={{
                            strokeColor: "#ff0000",
                            bgStrokeColor: "#52d737",
                            barWidth: 10,
                            valueSize: 15,
                            valueWeight: "bold",
                            valueFamily: "Calibri",
                            textSize: 10,
                            textWeight: "bold",
                            textFamily: "Calibri",
                          }}
                        />
                      </Box>
                    </Box>
                  )}
                </Box>

                {isRegistred == false && (
                  <>
                    <Col sm={12} md={10}>
                      <TextField
                        type="text"
                        size="small"
                        name="aadhar_no"
                        className="customButton"
                        label="Aadhaar Number"
                        variant="standard"
                        fullWidth
                        margin="normal"
                        value={details.aadhar_no}
                        onChange={(e) => {
                          const value = e.target.value;
                          // Only update if input is numeric and max length is 12
                          if (/^\d*$/.test(value) && value.length <= 12) {
                            handleChange(e);
                          }
                        }}
                        inputProps={{
                          maxLength: 12, // Max length for 12 digits
                          inputMode: "numeric", // Shows numeric keyboard on mobile
                        }}
                      />
                    </Col>

                    <Col sm={12} md={12}>
                      <MuiButton
                        type="primary"
                        variant="contained"
                        size={"medium"}
                        onClick={handleRemitterRegistration}
                      >
                        Register
                      </MuiButton>
                    </Col>
                  </>
                )}

                {isRegistred == true && (
                  <>
                    <Col md={12} className="mt-3">
                      <Radio.Group
                        onChange={(e) => setSelectOptions(e.target.value)}
                        value={selectOptions}
                        style={{
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        <Radio value="AB">Add Beneficiary</Radio>

                        <Radio
                          value="FT"
                          disabled={
                            remitterInfo?.beneficiaries?.length == 0
                              ? true
                              : false
                          }
                        >
                          Fund Tranfer
                        </Radio>
                      </Radio.Group>
                    </Col>

                    <Col sm={12} md={12}>
                      <TextField
                        fullWidth
                        type="text"
                        size="small"
                        name="beneficiaryMobileNumber"
                        InputLabelProps={{
                          shrink: details.beneficiaryMobileNumber,
                        }}
                        className="customButton"
                        label="Beneficiary Mobile Number"
                        variant="standard"
                        margin="normal"
                        value={details.beneficiaryMobileNumber}
                        onChange={(e) => {
                          const value = e.target.value;
                          // Allow only numbers and restrict to 10 characters
                          if (/^\d{0,10}$/.test(value)) {
                            handleChange(e);
                          }
                        }}
                      />
                    </Col>

                    <Col sm={12} md={12}>
                      <TextField
                        placeholder="Enter Account Number"
                        type="text"
                        size="small"
                        name="accountNumber"
                        className="customButton"
                        label="Account Number"
                        variant="standard"
                        fullWidth
                        margin="normal"
                        value={details.accountNumber}
                        onChange={handleChange}
                        InputLabelProps={{ shrink: details.accountNumber }}
                      />
                    </Col>
                    <Col md={12}>
                      <Autocomplete
                        options={bankList}
                        loading={bankLoading}
                        filterOptions={(options, state) => {
                          const inputValue = state.inputValue.toLowerCase();
                          const filtered = options.filter((option) => {
                            const shortnameMatch = option.shortname
                              ?.toLowerCase()
                              .includes(inputValue);
                            const nameMatch = option.name
                              ?.toLowerCase()
                              .includes(inputValue);

                            return shortnameMatch || nameMatch;
                          });

                          return filtered;
                        }}
                        renderOption={(props, option) => {
                          const { key, ...optionProps } = props;
                          return (
                            <Box
                              key={key}
                              component="li"
                              sx={{ "& > img": { mr: 2, flexShrink: 0 } }}
                              {...optionProps}
                            >
                              <img
                                loading="lazy"
                                width="25"
                                srcSet={
                                  option.icon
                                    ? `${apiUrl}/uploads/bank/${option.icon}`
                                    : bank
                                }
                                src={
                                  option.icon
                                    ? `${apiUrl}/uploads/bank/${option.icon}`
                                    : bank
                                }
                                alt=""
                              />
                              {option.name}
                            </Box>
                          );
                        }}
                        getOptionLabel={(option) => option.name}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Select Bank"
                            variant="standard"
                          />
                        )}
                        value={
                          bankList && details.ifsc
                            ? bankList.find(
                                (bank) => bank.ifscGlobal === details.ifsc
                              ) || null
                            : null
                        }
                        onChange={(event, value) => {
                          if (value) {
                            handleChange({
                              target: {
                                name: "ifsc",
                                value: value.ifscGlobal,
                              },
                            });
                            handleChange({
                              target: {
                                name: "bank_Id",
                                value: value.bank_Id,
                              },
                            });
                          }
                        }}
                      />
                    </Col>

                    <Col sm={12} md={12}>
                      <TextField
                        type="text"
                        size="small"
                        name="ifsc"
                        className="customButton"
                        label="Ifsc Code"
                        variant="standard"
                        fullWidth
                        margin="normal"
                        value={details.ifsc}
                        onChange={handleChange}
                        InputLabelProps={{ shrink: details.ifsc }}
                      />
                    </Col>
                    <Col sm={12} md={12}>
                      <TextField
                        fullWidth
                        type="text"
                        size="small"
                        name="firstName"
                        InputLabelProps={{ shrink: details.firstName }}
                        className="customButton"
                        label="Full Name"
                        variant="standard"
                        margin="normal"
                        value={details.firstName}
                        onChange={handleChange}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              {" "}
                              <Tag
                                style={{ cursor: "pointer" }}
                                onClick={verifyBank}
                                color="error"
                              >
                                Get Name
                              </Tag>
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Col>
                    {selectOptions == "FT" && (
                      <Col sm={12} md={6}>
                        <TextField
                          type="text"
                          size="small"
                          name="transferAmount"
                          className="customButton"
                          label="Amount"
                          variant="standard"
                          fullWidth
                          margin="normal"
                          value={details.transferAmount}
                          onChange={handleChange}
                        />
                      </Col>
                    )}
                    {selectOptions == "AB" ? (
                      <Col sm={12} md={12} className="mt-2">
                        <MuiButton
                          type="primary"
                          variant="contained"
                          size={"medium"}
                          onClick={handleBeneficiaryRegistration}
                        >
                          Add Beneficiary
                        </MuiButton>
                      </Col>
                    ) : (
                      <>
                        <Col
                          md={5}
                          style={{ marginTop: "35px", marginLeft: "1rem" }}
                        >
                          <Radio.Group
                            name="transferMode"
                            onChange={handleChange}
                            value={details.transferMode}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              fontSize: "0.6rem",
                            }}
                          >
                            <Radio value="IMPS">IMPS</Radio>

                            <Radio value="NEFT">NEFT</Radio>
                          </Radio.Group>
                        </Col>
                        <Col sm={12} md={12} className="mt-2">
                          <MuiButton
                            type="primary"
                            variant="contained"
                            size={"medium"}
                            onClick={() => toggleConfirmDetails()}
                          >
                            Transfer
                          </MuiButton>
                        </Col>
                      </>
                    )}
                  </>
                )}
              </Row>
            </div>
          </div>

          <div
            className="col-xxl-8 col-xl-4 col-lg-4 col-md-6 opBox"
            style={{
              overflowY: "auto",
              paddingRight: 0,
            }}
          >
            {remitterInfo ? (
              <BasicTable
                data={remitterInfo.beneficiaries}
                columns={columns}
                isFilters={true}
                filter={[]}
                isSeachable={true}
                isReport={false}
              />
            ) : (
              <RecentTransection entity={"Transaction"} report_id={"2_13"} />
            )}
          </div>
        </Row>
        {loading && <Loader />}
      </Container>

      <Receipt
        isOpen={receiptConfig.open}
        onClose={(prev) => setReceiptConfig({ ...prev, open: false })}
        status={receiptConfig.status}
        title={receiptConfig.title}
        message={receiptConfig.message}
        details={receiptConfig.details}
      />

      {popupConfig.status && (
        <ResponsePopup
          type={popupConfig.type}
          title={popupConfig.title}
          message={popupConfig.message}
          isOpen={popupConfig.status}
          toggle={(prev) => setPopupConfig({ ...prev, status: false })}
        />
      )}
      {openOtp && <OtpVerification length={6} onComplete={onComplete} />}
      {openRegOtp && (
        <OtpVerification length={6} onComplete={handleVerifyBene} />
      )}
      {openTxnOtp && (
        <OtpVerification length={6} onComplete={handleFundTransfer} />
      )}

      {false && <AadhaarAuthPopup />}
      {confirmDetails && (
        <ConfirmDetails
          open={confirmDetails}
          toggle={toggleConfirmDetails}
          details={{
            Name: details.firstName,
            Mobile: details.mobile,
            AccountNumber: details.accountNumber,
            Ifsc: details.ifsc,
            TransferMode: details.transferMode,
          }}
          onConfirm={async () => {
            toggleConfirmDetails();
            await handleGenerateTxnOtp();
          }}
          title="Confirm Details"
        />
      )}

      {openPin && (
        <PinInput
          length={4}
          onComplete={handleFundTransfer}
          setOpen={setOpenPin}
        />
      )}

      {openKyc && <Money2FA handleLoginOutlet={handleKyc} />}
    </div>
  );
};

export default InstantPayTransfer;
