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
import {
  DeleteOutlineSharp,
  SendAndArchiveOutlined,
  SendSharp,
} from "@mui/icons-material";
import { SendOutlined } from "@ant-design/icons";

import RecentTransection from "../../../Components/BasicTable/RecentTransection";
import AuthMoney2FA from "../../Auth/AuthMoney2FA";
const PaySprintBank2Transfer = ({ outletId }) => {
  const [loading, setLoading] = useState(false);
  const [isRegistred, setIsRegistered] = useState(null);
  const [remitterInfo, setRemitterInfo] = useState(null);
  const [openTrxOtp,setOpenTrxOtp] = useState(false);
  const [kycInit, setKycInit] = useState(false);
  const [openRegOtp,setOpenRegOtp] = useState(false);
  const [otpResp, setOtpResp] = useState(null);
  const [openOtp, setOpenOtp] = useState(false);
  const [selectOptions, setSelectOptions] = useState("AB");
  const { state } = useLocation();
  debugger
  console.log(state)
  const [details, setDetails] = useState({
    OutletId: outletId,
    service: state.activeService,
    transferMode: "IMPS",
    pipe: "bank2"
  });

  function handleAutoFillDetails(info) {
    const {
      bene_id: beneficiaryId,
      name: firstName,
      accno: accountNumber,
      ifsc: ifsc,
      bank,
    } = info;
    setDetails((prev) => ({
      ...prev,
      beneficiaryId,
      firstName,
      accountNumber,
      ifsc,
    }));
    setSelectOptions("FT");
  }

  const [popupConfig, setPopupConfig] = useState({
    status: false,
    title: "",
    message: "",
    type: "",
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

    if (name === "mobile" && value.length > 10) return;

    setDetails((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "mobile" && value.length === 10) {
      handleRemitterProfile(value);
    }
  };

  async function handleRemitterProfile(value) {
    const location = await getUserLocation();

    if (!value) return toast.error("Please enter a mobile number.");
    try {
      setLoading(true);
      const result = await api.post(`/pay-sprint/check_remitter_profile`, {
        ...details,
        ...location,
        mobile: value,
      });

      if (result.data?.message?.message) {
        setPopupConfig({
          status: true,
          title: "Error",
          message:
            result.data?.message?.message,
          type: "error",
        });
        
        return
      }
      if (result?.data?.status == "new") {
        setPopupConfig({
          status: true,
          title: "OTP Sent",
          message: `OTP sent to remitter mobile number XXXXXXX${details.mobile.slice(
            -3
          )}`,
          type: "success",
        });
        setOtpResp(result.data);
        setOpenRegOtp(true);
        setIsRegistered(false);
      } else if (result?.data?.status == "kyc") {
        setIsRegistered(false);
       
      
      }else if (result.status == 200) {
        setRemitterInfo(result.data);
        setIsRegistered(true);
      }  else {
        setIsRegistered(true);
        setRemitterInfo({...result.data.data});
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong.");

    } finally {
      setLoading(false);
    }
  }

  async function handleRemitterRegistration() {
    if (!details.mobile) return toast.error("Please enter a mobile number.");
    if (!details.aadhaar_number) return toast.error("Please enter a aadhaar number.");
debugger

    try {
      setLoading(true);

      const result = await api.post(`/pay-sprint/verify-aadhaar`, {
        ...details,
      });

      setPopupConfig({
        status: true,
        title: "Success",
        message: result.data.message || `Remitter Registered Successfully.`,
        type: "success",
      });
      // setDetails({
      //   OutletId: outletId,
      //   service: state.activeService,
      //   transferMode: "IMPS",
      //   mobile: details.mobile,
      // });
      setOtpResp({...result.data})
      setKycInit(true);
    } catch (error) {
      console.error("An error occurred:", error);
      setPopupConfig({
        status: true,
        title: "Failed",
        message:
          error?.response?.data?.message ||
          "Unable to create remitter. please try again later.",
        type: "error",
      });
    } finally {
      setLoading(false);
      setOpenRegOtp(false);
    }
  }

  async function handleBeneficiaryRegistration() {
    if (!details.accountNumber)
      return toast.error("Please enter a account number.");
    if (!details.ifsc) return toast.error("Please enter a ifsc.");
    if (!details.firstName) return toast.error("Please enter a full name.");

    try {
      setLoading(true);
      console.log(details);

      const result = await api.post(`/pay-sprint/create_beneficiary`, {
        ...details,
      });

      setPopupConfig({
        status: true,
        title: "Beneficiary Added",
        message: "Beneficiary Added Successfully.",
        type: "success",
      });

      handleAutoFillDetails({
        ...result.data.response,
        firstName: result.data.response.name,
      });
      setRemitterInfo((prev) => ({
        ...prev,
        beneficiaries: [...remitterInfo.beneficiaries, result.data.response],
      }));
      setSelectOptions("FT");
    } catch (error) {
      console.error("An error occurred:", error);
      if (error.response.status === 400) {
        setIsRegistered(false);
      } else {
        setPopupConfig({
          status: true,
          title: "Failed",
          message: error.response?.data?.message || "Unable to create remitter. please try again later.",
          type: "error",
        });
      }
    } finally {
      setLoading(false);
    }
  }

  async function verifyBank() {
    try {
        const location = await getUserLocation();
        const result = await api.post(`/common/portal-instantBankVerify`, {
            ...details,
            fundCode: state.categories[0].fund,
            ...location,
            bankIfsc: details.ifsc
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
  async function handleFundTransfer(otp) {
    if (!details.accountNumber)
      return toast.error("please enter account number.");
    if (!details.transferAmount) return toast.error("please enter amount.");
    if (!details.ifsc) return toast.error("please enter ifsc code.");
    if (!details.transferMode)
      return toast.error("please select transfer mode.");

    if (!details.firstName) return toast.error("please enter full name.");
debugger
    try {
      setLoading(true);
      const location = await getUserLocation();
      const result = await api.post(`/money/fund-transfer`, {
        ...details,
        fundCode: state.categories.filter((a) => a.id == state.active)[0].fund,
        opCode: 770,
        // filterOperaterByAmount(
        //   state.categories,
        //   state.active,
        //   details.transferAmount
        // ),
        ...location,
        reqType: "paysprint",
        otp:otp
      });

      setDetails({
        OutletId: outletId,
        service: state.activeService,
        transferMode: "IMPS",
        mobile: "",
      });
      setIsRegistered(null);
      setRemitterInfo({});
      setOpenOtp(false)
      setOpenTrxOtp(false)
      setOpenRegOtp(false)
      setPopupConfig({
        status: true,
        title: "Money Transfered",
        message: result?.data?.message?.message || "Money transfred successfully.",
        type: "success",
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
            error?.response?.data?.message?.message ||
            "Unable to transfer money. please try again later.",
          type: "error",
        });
        setIsRegistered(null);
      }
    } finally {
      setLoading(false);
      setOpenOtp(false)
      setOpenTrxOtp(false)
      setOpenRegOtp(false)
    }
  }

  async function onComplete(otp) {
    setOtpResp({ ...otpResp, otp });
    setOpenOtp(false);
  }


  function handleTranferClick(params) {
    handleAutoFillDetails(params);
  }

  async function handleSubmit(params) {
    try {
      const location = await getUserLocation();

      setLoading(true);

      const resData = await api.post("/pay-sprint/verify-kyc", {
        ...details,
        biometricData: params.biometricData,
        otp: params.aadhaar_number,
        ...location,
        ...otpResp
      })
      setOtpResp({});
      setKycInit(false);
      await handleRemitterProfile(details.mobile)
    } catch (error) {
      setPopupConfig({
        status: true,
        title: "Failed",
        message:
          error?.response?.data?.message ||
          "Unable to perfrom kyc. please try again later.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  }

  async function generateOtpHandler() {
    if (!details.accountNumber)
      return toast.error("please enter account number.");
    if (!details.transferAmount) return toast.error("please enter amount.");
    if (!details.ifsc) return toast.error("please enter ifsc code.");
    if (!details.transferMode)
      return toast.error("please select transfer mode.");

    if (!details.firstName) return toast.error("please enter full name.");

    try {
      const location = await getUserLocation();
      debugger
      setLoading(true);
debugger
      const resData = await api.post("/money/paysprint-validotp", {
        ...details,
        ...location
      })
      setDetails((prev) => ({
        ...prev,
        "stateresp": resData.data.stateresp,
      }));
      setPopupConfig({
        status: true,
        title: "OTP SEND",
        message:
        resData?.data?.message ||
          "Otp has been send to the remitter mobile number..",
        type: "success",
      });
      setOpenTrxOtp(true);
      setOtpResp({})
    } catch (error) {
      setPopupConfig({
        status: true,
        title: "Failed",
        message:
          error?.response?.data?.message ||
          "Unable to send otp. please try again later.",
        type: "error",
      });
    } finally {
      setLoading(false);

    }
  }


  async function handleDeleteBene(id) {
    try {
      const location = await getUserLocation();

      setLoading(true);

      const resData = await api.post("/pay-sprint/delete_beneficiary", {
        mobile: details.mobile,
        beneficiaryId: id,
        pipe: "bank2"
      })

      setPopupConfig({
        status: true,
        title: "Success",
        message: resData?.data?.message || "beneficiary deleted successfully.",
        type: "success",
      });
      
      await handleRemitterProfile(details.mobile)
    } catch (error) {
      setPopupConfig({
        status: true,
        title: "Failed",
        message:
          error?.response?.data?.message ||
          "Unable to deleted beneficiary.",
        type: "success",
      });
    } finally {
      setLoading(false);
    }
  }

  const columns = [
    {
      accessorKey: "name",
      header: "Beneficiary Name",
      size: 100,
    },
    {
      accessorKey: "accno",
      header: "Account",
    },
    {
      accessorKey: "ifsc",
      header: "Ifsc",
    },
    {
      accessorKey: "bankname",
      header: "Bank",
      size: 200,
    },
    {
      accessorKey: "Action",
      header: "Action",
      cell: (row) => {
        return (
          <div className="d-flex align-items-center justify-content-center gap-2">
            <div
              type="primary"
              onClick={() => handleTranferClick(row.row.original)}
            >
              <SendSharp />
            </div>

            <div
              type="primary"
              onClick={() => handleDeleteBene(row.row.original.bene_id)}
            >
              <DeleteOutlineSharp />
            </div>
          </div>
        );
      },
    },
  ];
  const totalLimit = remitterInfo?.limit;
  const usedLimit = remitterInfo?.limitDetails?.consumedDailyLimit;
  const remainingLimit = totalLimit - usedLimit;

  // Data for Doughnut Chart
  const data = [
    { name: "Used Limit", value: usedLimit, color: "red" },
    { name: "Remaining Limit", value: remainingLimit, color: "green" },
  ];
  return (
    <div>
      <Container fluid>
        <Row>
          <div className="col-xxl-4 col-xl-8 col-lg-8 col-md-6">
            <div className="recharge__paymentbox">
              <Row>
                <h5>Money Transfer Fino 2</h5>
              </Row>

              <Row>
                <Box
                  sx={{ width: "100%", position: "relative", display: "flex" }}
                >
                  <Box style={{ flex: 1 }}>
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
                            {remitterInfo.fname}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{ fontSize: "0.75rem", color: "green" }}
                          >
                            Limit: ₹{totalLimit}
                          </Typography>
                        </Box>
                      </>
                    )}
                  </Box>

                  {remitterInfo && (
                    <Box>
                      <Box>
                        <PieChart
                          series={[
                            {
                              data: [...data],
                              outerRadius: 20,
                              innerRadius: 11,
                              cx: 30,
                            },
                          ]}
                          width={60}
                          height={90}
                        />
                      </Box>
                    </Box>
                  )}
                </Box>

                {isRegistred == false && (
                  <>
                    <Col sm={12} md={12}>
                      <TextField
                        type="text"
                        size="small"
                        name="aadhaar_number"
                        className="customButton"
                        label="Aadhaar Mumber"
                        variant="standard"
                        fullWidth
                        margin="normal"
                        value={details.aadhaar_number}
                        onChange={handleChange}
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
                        getOptionLabel={(option) => option.name || ""}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Select Bank"
                            variant="standard"
                          />
                        )}
                        value={
                          bankList
                            ? bankList.find(
                                (bank) => bank.ifscGlobal == details.ifsc
                              )
                            : null
                        }
                        onChange={(event, value) => {
                          if (value) {
                            handleChange({
                              target: {
                                name: "ifsc",
                                value: value.ifscGlobal,
                              },
                            })
                            handleChange({
                              target: {
                                name: "bankid",
                                value: value.id,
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
                            defaultValue={"IMPS"}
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
                            onClick={generateOtpHandler}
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
            {remitterInfo && (
              <BasicTable
                data={remitterInfo?.beneficiaries || []}
                columns={columns}
                isFilters={true}
                filter={[]}
                isSeachable={true}
                isReport={false}
              />
            )}
          </div>
        </Row>
        {loading && <Loader />}
        <Row className="gap-3 mt-3">
          <RecentTransection entity={"Transaction"} report_id={"2_13"} />
        </Row>
      </Container>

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
      {kycInit && <AuthMoney2FA type="paysprint2" handleSubmit={handleSubmit} />}
      {openTrxOtp && <OtpVerification length={6} onComplete={handleFundTransfer} />}
      {openRegOtp && <OtpVerification length={6} onComplete={handleRemitterRegistration} />}

    </div>
  );
};

export default PaySprintBank2Transfer;
