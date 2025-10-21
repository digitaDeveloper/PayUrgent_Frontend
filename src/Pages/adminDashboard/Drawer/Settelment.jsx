import { Box, TextField } from "@mui/material";
import { Button, Card, Drawer, Tag, Upload, Tabs, Popconfirm } from "antd";
import React, { useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CloseCircleOutlined } from "@ant-design/icons";
import Autocomplete from "@mui/material/Autocomplete";
import { BsArrowLeft } from "react-icons/bs";
import { InboxOutlined } from "@ant-design/icons";
import { z } from "zod";
import api from "../../../service/axios/api";
import { Input, Toast } from "reactstrap";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import { getBankList } from "../../../service/Services";
import bank from "../../../assets/images/bank.png";
import Wallet2Wallet from "./Wallet2Wallet";
import Loader from "../../../Components/Loader";
import { useLocation } from "react-router-dom";
import TransactionStatus from "../../../Components/TransectionStatus";
import { Delete, DeleteOutline } from "@mui/icons-material";

const { Dragger } = Upload;
const SettelmentRequest = ({ open, onClose, accountNo: propAccountNo }) => {
  const { state } = useLocation();
  const [childrenDrawer, setChildrenDrawer] = useState(false);
  const [childrenDrawer2, setChildrenDrawer2] = useState(false);
  const [selectedBank, setSelectedBank] = useState(null);
  const [ifscCode, setIfscCode] = useState("");
  const [accountNo, setAccountNo] = useState("");
  const [beneficaryName, setBeneficaryName] = useState("");
  const [userAccounts, setUserAccounts] = useState([]);
  const [openOtp, setOpenOtp] = useState(false);
  const [openAccountOtp, setOpenAccountOtp] = useState(false);
  const [amount, setAmount] = useState("");
  const [otp, setOtp] = useState("");

  const [showAlert, setShowAlert] = useState(false);
  const [trxDetails, setTrxDetails] = useState({});
  const [settelmentLimit, setSettelmentLimit] = useState(0);
  function resetAccounts() {
    //setSelectedBank(null);
    setIfscCode("");
    setAccountNo("");
    setBeneficaryName("");
  }
  const [isLoading, setIsLoading] = useState(false);

  const [error, setError] = useState("");

  const handleAmountChange = (e) => {
    const value = e.target.value;

    // Ensure the entered value is a valid number
    if (!/^\d*\.?\d*$/.test(value)) {
      return;
    }

    // Check if the entered amount exceeds the settlement limit
    if (selectedBank && Number(value) > settelmentLimit) {
      setError(`Amount cannot exceed the limit of ${settelmentLimit}`);
    } else {
      setError("");
    }

    // Update the amount value only if valid
    setAmount(value);
  };

  const [activeTab, setActiveTab] = useState("IMPS"); // Track active tab

  const handleTabChange = (key) => {
    setActiveTab(key);
  };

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

  const {
    isLoading: bankIsloading,
    error: Bankerror,
    data: banks,
    refetch,
  } = useQuery({
    queryKey: ["user_Banks"],
    queryFn: async () => {
      try {
        const response = await api.get("/useraccounts/getaccountsbyid");
        setUserAccounts(response.data);
        setSelectedBank(response.data[0]);
        debugger;
        setSettelmentLimit(response.data[0].LimitSettlement);
        return response.data;
      } catch (error) {
        throw error;
      }
    },
    refetchOnWindowFocus: false,
  });

  const showChildrenDrawer = (bank) => {
    setSelectedBank(bank);
    setChildrenDrawer(true);
  };

  const onChildrenDrawerClose = () => {
    setChildrenDrawer(false);
    resetAccounts();
    setShowAlert(false);
    setAmount("");
    setSelectedBank(null);
    setOpenAccountOtp(false);
    setOpenAccountOtp("");
  };

  const showChildrenDrawer1 = (bank) => {
    if (userAccounts.length >= 10) {
      return toast.error(
        "Maximum account limit reached (10). Please delete an account to add a new one."
      );
    }

    setChildrenDrawer2(true);
  };

  const onChildrenDrawerClose1 = () => {
    setChildrenDrawer2(false);
  };

  async function getName() {
    try {
      setIsLoading(true);
      const response = await api.post(
        "/common/portal-instantBankVerify",
        {
          accountNumber: accountNo,
          bankIfsc: ifscCode,
          opCode: 904,
        },
        {
          withCredentials: true,
        }
      );
      setBeneficaryName(response.data.name);
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  }
  async function handleAddAccounts() {
    if (userAccounts.length >= 10) {
      return toast.error(
        "Maximum account limit reached (10). Please delete an account to add a new one."
      );
    }

    setIsLoading(true);
    if (!selectedBank) return toast.error("Please select a bank.");
    if (!beneficaryName)
      return toast.error("Please enter account holder name.");
    if (!ifscCode) return toast.error("Please enter IFSC code.");
    if (!accountNo) return toast.error("Please enter account number.");

    try {
      await api.post("/useraccounts/adduserbankaccount", {
        accountNo,
        beneficaryName,
        branchIfsc: ifscCode,
        bankName: selectedBank,
      });
      resetAccounts();
      refetch();
      toast.success("Account added successfully.");
      onChildrenDrawerClose();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleCreateRequest(iscash = "false") {
    if (!amount) return toast.error("Please enter amount.");

    try {
      setIsLoading(true);
      const resp = await api.post("/settelment/create-request", {
        amount,
        iscash,
        ...selectedBank,
        mode: activeTab,
      });

      if (resp.data.status == "Success") {
        toast.success("Request submit successfull.");
        setTrxDetails({
          transactionID: "",
          status: "success",
        });
      } else if (resp.data.message == "Insufficent Balance") {
        toast.warn("Your wallet balance is low.");
        setTrxDetails({
          transactionID: "",
          status: "failed",
          message: "Insufficent wallet balance",
        });
      } else {
        toast.error("Request Failed.");
        setTrxDetails({
          transactionID: "",
          status: "pending",
        });
      }
      setShowAlert(true);
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      setIsLoading(false);
      setOpenOtp(false);
    }
  }

  async function handleCreateReqByMode(isCash) {
    if ((settelmentLimit || 0) < amount) {
      return toast.error("Insufficient settlement limit for this transaction.");
    }

    debugger;
    if (activeTab == "IMPS") {
      await generateOtp("fundtransfer");
    } else {
      await handleCreateRequest(isCash);
    }
  }

  async function generateOtp(type) {
    try {
      setIsLoading(true);
      const resp = await api.post("/users/request-otp", {
        amount,
        type: type,
        accNo: selectedBank.accountNo
          ? `XXXX-XXXX-XXXX-${selectedBank.accountNo.slice(-4)}`
          : "",
      });
      if (type == "accverification") {
        setOpenAccountOtp(true);
      } else {
        setOpenOtp(true);
      }
    } catch (error) {
      toast.error(error.response.data.message ?? "Failed to generate otp.");
    } finally {
      setIsLoading(false);
    }
  }

  async function verifyOtp(otp) {
    try {
      setIsLoading(true);
      const resp = await api.post("/users/verify-otp", {
        otp: otp,
      });
      toast.success("Otp verified successfully.");
      await handleCreateRequest(false);
    } catch (error) {
      toast.error(error.response.data.message ?? "Something went wrong.");
    } finally {
      setIsLoading(false);
      setOpenAccountOtp(false);
      setOtp("");
    }
  }

  async function verifyOtpAccount(otp) {
    try {
      setIsLoading(true);
      const resp = await api.post("/users/verify-otp", {
        otp: otp,
      });
      toast.success("Otp verified successfully.");
      await handleAddAccounts();
    } catch (error) {
      toast.error("Something went wrong.");
    } finally {
      setIsLoading(false);
      setOpenOtp(false);
      setOtp("");
    }
  }

  async function handleDeleteAccount(id) {
    try {
      const resp = await api.delete(`/useraccounts/delete-account/${id}`);
      await refetch();
      toast.success("Account deleted successfully.");
    } catch (error) {
      toast.error(error?.response?.data?.message ?? "Something went wrong.");
    }
  }
  return (
    <Drawer
      title="Settlement Request"
      width={450}
      closable={false}
      onClose={onClose}
      open={open}
      closeIcon={<CloseCircleOutlined />}
    >
      <Tabs defaultActiveKey="1">
        <Tabs.TabPane tab="Bank Transfer" key="1">
          {/* Content for Bank Transfer */}
          <div className="d-flex flex-column gap-3">
            <div className="d-flex justify-content-end float-end">
              <Button type="primary" onClick={() => showChildrenDrawer1()}>
                Add Account
              </Button>
            </div>
            {userAccounts.length > 0 &&
              userAccounts.map((bank) => (
                <Card
                  key={bank.bankName}
                  title={
                    bank.down ? (
                      <>
                        <span style={{ marginRight: "10px" }}>
                          {bank.bankName}
                        </span>
                        <Tag
                          color={bank.type === "Primary" ? "blue" : "yellow"}
                        >
                          {bank.type}
                        </Tag>
                      </>
                    ) : (
                      <div style={{ cursor: "pointer" }}>
                        <span style={{ marginRight: "8px" }}>
                          {bank.bankName}
                        </span>
                        <Tag color={bank.type === "Primary" ? "blue" : "red"}>
                          {bank.type}
                        </Tag>
                        <Tag
                          color={
                            bank.status === "Approved"
                              ? "green"
                              : bank.status === "Rejected"
                              ? "red"
                              : "orange"
                          }
                        >
                          {bank.status}
                        </Tag>

                        <Popconfirm
                          title="Are you sure you want to delete this account?"
                          onConfirm={() => handleDeleteAccount(bank.id)}
                          okText="Yes"
                          cancelText="No"
                          placement="topLeft"
                        >
                          <DeleteOutline
                            style={{ cursor: "pointer" }}
                            color="error"
                          />
                        </Popconfirm>
                      </div>
                    )
                  }
                  bordered={true}
                  style={{ boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px" }}
                >
                  <div
                    onClick={() => {
                      if (bank.status != "Approved" || bank.down) return;
                      showChildrenDrawer(bank);
                    }}
                    style={{ cursor: "pointer" }}
                    className="wallet-details d-flex justify-content-between"
                  >
                    <div>
                      <span className="text-muted">{bank.beneficaryName}</span>
                      <h6 style={{ color: "#034C91" }}>{bank.accountNo}</h6>
                    </div>
                    <div>
                      <span className="text-muted">IFSC CODE</span>
                      <h6 style={{ color: "#034C91" }}>{bank.branchIfsc}</h6>
                    </div>
                  </div>
                </Card>
              ))}
          </div>
        </Tabs.TabPane>
        <Tabs.TabPane tab="UPI Transfer" key="2">
          UPI TRANSFER
        </Tabs.TabPane>
        <Tabs.TabPane tab="Wallet" key="3">
          <Wallet2Wallet />
        </Tabs.TabPane>
        <Tabs.TabPane tab="Cash" key="4">
          <div>
            <div className="col-md-12 mt-3">
              <TextField
                label="Amount"
                placeholder="Enter amount"
                size="small"
                fullWidth
                value={amount}
                onChange={handleAmountChange}
                inputProps={{
                  inputMode: "numeric", // For mobile devices, show numeric keyboard
                  pattern: `^\\d*\\.?\\d*$`, // Only allows numeric input (with optional decimal)
                }}
              />
              {error ? (
                <span className="text-danger">{error}</span>
              ) : (
                <span className="mt-2">
                  Settlement Limit: {settelmentLimit}{" "}
                </span>
              )}
            </div>
            <div className="col-md-3 mt-3">
              <Button
                type="primary"
                size="large"
                htmlType="submit"
                onClick={() => handleCreateReqByMode("true")}
                disabled={(settelmentLimit || 0) < amount ? true : false}
              >
                Create Request
              </Button>
            </div>
          </div>
        </Tabs.TabPane>
      </Tabs>

      <Drawer
        title="Create Request"
        width={500}
        closable={false}
        onClose={onChildrenDrawerClose}
        open={childrenDrawer}
      >
        <div className="d-flex justify-content-between">
          <Button
            type="default"
            size="middle"
            icon={<BsArrowLeft />}
            className="mb-5"
            onClick={onChildrenDrawerClose}
          >
            Back
          </Button>

          <div></div>
        </div>

        {!showAlert ? (
          <div className="row mt-3">
            <div className="col-md-12 mb-3">
              <TextField
                label="Bank"
                placeholder="Enter bank name"
                size="small"
                fullWidth
                value={selectedBank?.bankName}
                disabled
              />
            </div>
            <div className="col-md-12">
              <TextField
                label="Account Number"
                placeholder="Enter account number"
                size="small"
                fullWidth
                value={selectedBank?.accountNo}
                disabled
              />
              <span>{selectedBank?.beneficaryName}</span>
            </div>
            <div className="col-md-12 mt-3">
              <TextField
                label="IFSC Code"
                placeholder="Enter ifsc code"
                size="small"
                fullWidth
                value={selectedBank?.branchIfsc}
                disabled
              />
            </div>

            <div className="col-md-12 mt-3">
              <label htmlFor="">Select Mode</label>
              <Tabs defaultActiveKey="IMPS" onChange={handleTabChange}>
                <Tabs.TabPane tab="IMPS" key="IMPS"></Tabs.TabPane>
                <Tabs.TabPane tab="NEFT" key="NEFT"></Tabs.TabPane>
                <Tabs.TabPane tab="RTGS" key="RTGS"></Tabs.TabPane>
              </Tabs>
            </div>

            <div className="col-md-12 mt-3">
              <TextField
                label="Amount"
                placeholder="Enter amount"
                size="small"
                fullWidth
                value={amount}
                onChange={handleAmountChange}
                inputProps={{
                  inputMode: "numeric", // For mobile devices, show numeric keyboard
                  pattern: `^\\d*\\.?\\d*$`, // Only allows numeric input (with optional decimal)
                }}
              />
              {error ? (
                <span className="text-danger">{error}</span>
              ) : (
                <span className="mt-2">
                  Settlement Limit: {settelmentLimit}{" "}
                </span>
              )}
            </div>

            <div className="col-md-3 mt-3">
              <Button
                type="primary"
                size="large"
                htmlType="submit"
                disabled={settelmentLimit < amount ? true : false}
                onClick={() => handleCreateReqByMode("false")}
              >
                Create Request
              </Button>
            </div>

            <div className="mt-5">
              {openOtp && <OTPInput length={6} onSubmitOTP={verifyOtp} />}
            </div>
          </div>
        ) : (
          <TransactionStatus
            details={{
              name: selectedBank?.beneficaryName,
              bankName: selectedBank?.bankName,
              accountNumber: selectedBank?.accountNo,
              ifsc: selectedBank?.branchIfsc,
              mode: activeTab,
              ...trxDetails,
            }}
            show={true} // toggle to show/hide
          />
        )}
        {isLoading && <Loader />}
      </Drawer>

      <Drawer
        title="ADD ACCOUNT"
        width={500}
        closable={false}
        onClose={onChildrenDrawerClose1}
        open={childrenDrawer2}
      >
        <Button
          type="default"
          size="middle"
          icon={<BsArrowLeft />}
          className="mb-5"
          onClick={onChildrenDrawerClose1}
        >
          Back
        </Button>

        <div className="row mt-3">
          <div className="col-md-12">
            <Autocomplete
              options={bankList}
              loading={bankLoading}
              filterOptions={(options, state) => {
                const inputValue = state.inputValue.toLowerCase();
                return options.filter((option) => {
                  const shortnameMatch = option.shortname
                    ?.toLowerCase()
                    .includes(inputValue);
                  const nameMatch = option.name
                    ?.toLowerCase()
                    .includes(inputValue);
                  return shortnameMatch || nameMatch;
                });
              }}
              renderOption={(props, option) => (
                <Box
                  component="li"
                  {...props}
                  key={option.id} // Ensure each option has a unique key
                  sx={{ "& > img": { mr: 2, flexShrink: 0 } }}
                >
                  <img
                    loading="lazy"
                    width="25"
                    srcSet={
                      option.icon
                        ? `https://totalaquaadvance.com/uploads/bank/${option.icon}`
                        : bank
                    }
                    src={
                      option.icon
                        ? `https://totalaquaadvance.com/uploads/bank/${option.icon}`
                        : bank
                    }
                    alt=""
                  />
                  {option.name}
                </Box>
              )}
              getOptionLabel={(option) => option.name || ""}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Select Bank"
                  variant="outlined"
                  size="small"
                />
              )}
              value={
                bankList
                  ? bankList.find((bank) => bank.id === selectedBank)
                  : null
              }
              onChange={(event, value) => {
                setIfscCode(value.ifscGlobal);
                setSelectedBank(value.id);
              }}
            />
          </div>
          <div className="col-md-12 mt-3">
            <TextField
              label="IFSC Code"
              placeholder="Enter ifsc code"
              size="small"
              fullWidth
              value={ifscCode}
              onChange={(e) => setIfscCode(e.target.value)}
            />
          </div>

          <div className="col-md-12 mt-3">
            <TextField
              label="Account Number"
              placeholder="Enter account number."
              size="small"
              fullWidth
              onChange={(e) => setAccountNo(e.target.value)}
            />
          </div>

          <div className="col-md-9 mt-3">
            <TextField
              label="Account Holder Name"
              placeholder="Enter account holder name."
              size="small"
              value={beneficaryName}
              fullWidth
              onChange={(e) => setBeneficaryName(e.target.value)}
            />
          </div>

          <div className="col-md-3 mt-3">
            <Button
              type="link"
              size="large"
              htmlType="submit"
              onClick={getName}
            >
              GET NAME
            </Button>
          </div>
          <div className="col-md-3 mt-3">
            <Button
              type="primary"
              size="large"
              htmlType="submit"
              onClick={() => {
                generateOtp("accverification");
              }}
            >
              Add Account
            </Button>
          </div>

          <div className="mt-5">
            {openAccountOtp && (
              <OTPInput length={6} onSubmitOTP={verifyOtpAccount} />
            )}
          </div>
        </div>
      </Drawer>
    </Drawer>
  );
};

const OTPInput = ({ length = 6, onSubmitOTP }) => {
  const inputs = useRef([]);

  const handleChange = (e, index) => {
    const value = e.target.value.replace(/\D/, ""); // Allow only digits
    if (value) {
      if (index < length - 1) {
        inputs.current[index + 1].focus();
      }
    }

    const otp = inputs.current.map((input) => input.value).join("");
    if (otp.length === length) {
      onSubmitOTP(otp); // Auto-submit when all fields are filled
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  return (
    <>
      <h6 className="text-center">
        Enter OTP sent to your registered mobile number.
      </h6>
      <div className="d-flex justify-content-center gap-2">
        {Array.from({ length }).map((_, index) => (
          <input
            key={index}
            type="text"
            className="form-control text-center"
            maxLength="1"
            style={{ width: "3rem", fontSize: "1.5rem" }}
            ref={(el) => (inputs.current[index] = el)}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          />
        ))}
      </div>
    </>
  );
};

export default SettelmentRequest;
