import React, { useEffect, useState } from "react";
import { Container, Row, Col, Button, Label } from "reactstrap";
import {
  TextField,
  Switch,
  FormControlLabel,
  Autocomplete,
  Box,
} from "@mui/material";
import { Radio } from "antd";
import { Fingerprint } from "@mui/icons-material";
import Loader from "../../../Components/Loader";
import MFS from "../../../assets/images/client/MFS.png";
import morph from "../../../assets/images/client/morph.png";
import secu from "../../../assets/images/client/secu.png";
import scan from "../../../assets/images/scan.gif";
import { checkDeviceConnection, handleCapture } from "../../../utils/mfs100";

import ResponsePopup from "../../../Components/Popups/ResponcePopup";

import { getBankList } from "../../../service/Services";
import { useQuery } from "@tanstack/react-query";
import { apiUrl } from "../../../utils/constant";
import bank from "../../../assets/images/bank.png";
import { toast } from "react-toastify";
import api from "../../../service/axios/api";
import {
  filterOperaterByAmount,
  getUserLocation,
} from "../../../utils/Utility";
import { useLocation } from "react-router-dom";
import Receipt from "../../../Components/Receipt/Receipts";
import scannow from "../../../assets/images/json/Finger.json";
import LottiePlayer from "../../../Components/player";

const BalanceEnq = ({
  sharedState,
  onStateChange,
  reset,
  updateWalletBalance,
}) => {
  const [aadhaarEnabled, setAadhaarEnabled] = useState(false);
  const [dropChnage, setDropChnage] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [deviceState, setDeviceState] = useState("");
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
  const { state } = useLocation();

  const handleAadhaarSwitch = (event) => {
    setAadhaarEnabled(event.target.checked);
  };

  const handleFingerprintCapture = async () => {
    setDeviceState("Delecting Device");
    if (!sharedState.selectedBiomatric)
      return toast.error("Please select a device to capture fingerprint.");
    try {
      const status = await checkDeviceConnection();
      if (!status) {
        return toast.error("Unable to detect device.");
      }
      setDeviceState("Scan Finger");

      const fingerData = await handleCapture(sharedState.selectedBiomatric,true);
      if(fingerData.length < 5){
        toast.error("Finger not captured properly please capture again.")
        return
      }
      setDeviceState("Finger Captured");
      return fingerData;
    } catch (error) {
      setPopupConfig({
        status: true,
        title: "Error",
        message: error.message,
        type: "error",
      });
    }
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

  const [recentBanks, setRecentBanks] = useState([]);

  useEffect(() => {
    const storedRecentBanks = localStorage.getItem("recentBanks");
    if (storedRecentBanks) {
      setRecentBanks(JSON.parse(storedRecentBanks));
    }
  }, []);

  useEffect(() => {
    if (sharedState.bankiin) {
      const selectedBank = bankList.find(
        (bank) => bank.iinno === sharedState.bankiin
      );
      if (selectedBank) {
        const updatedRecentBanks = [
          selectedBank,
          ...recentBanks.filter((bank) => bank.id !== sharedState.bankiin),
        ];
        const newRecentBanks = updatedRecentBanks.slice(0, 5); // Keep only the last 3

        setRecentBanks(newRecentBanks);
        localStorage.setItem("recentBanks", JSON.stringify(newRecentBanks));
      }
    }
  }, [dropChnage]);

  async function handleBalanceEnq() {
    ;
    if (!sharedState.mobile.length == 10) return toast.error(`Please enter mobile.`);
    if (!sharedState.aadhar) return toast.error(`Please enter aadhar.`);
    if (!sharedState.bankiin) return toast.error(`Please select bank.`);

    try {
      const biomatricData = await handleFingerprintCapture();
      if(!biomatricData) return toast.error("biomatricData is required")

      setIsLoading(true);
      const location = await getUserLocation();
      const stateData = {
        ...sharedState,
        aadhar: sharedState.aadhar.split("-").join(""),
      };
      const responce = await api.post(`${apiUrl}/apes/balance-enquiry`, {
        ...location,
        ...stateData,
        biomatricData,
        fundCode: state.categories.filter((a) => a.id == state.active)[0].fund,
      });
      ;
      setReceiptConfig({
        open: true,
        title: "Transaction Successfull",
        status: "success",
        message: "Balance enquiry successfully.",
        details: [
          { title: "Transaction ID", value: responce.data?.response?.ipayId },
          { title: "Bank Ref ID", value: responce.data?.response?.operatorId },
          { title: "Order Type", value: "BALANCE ENQUIRY" },
          {
            title: "Avaliable Balance",
            value: responce.data?.response?.bankAccountBalance,
          },
        ],
      });
      updateWalletBalance(responce.data?.wallet);
      //reset();
    } catch (err) {
      try {
        
        let error = JSON.parse(err.response?.data?.message);
        
        setReceiptConfig({
          open: true,
          title: "Transaction Failed",
          status: "error",
          message: error || error?.status || "Balance enquiry Failed.",
          details: [
            { title: "Transaction ID", value: error?.ipayId },
            { title: "Bank Ref ID", value: error?.operatorId },
            { title: "Order Type", value: "BALANCE ENQUIRY" },
            {
              title: "Avaliable Balance",
              value: error?.bankAccountBalance,
            },
          ],
        });
      } catch (error) {
        setPopupConfig({
          status: true,
          title: "Error",
          message: err.response?.data?.message || "Something went wrong",
          type: "error",
        });
      }
    } finally {
      setDeviceState("");
      setIsLoading(false);
    }
  }

  return (
    <div>
      <Container fluid className="mt-3">
        <Row className="gap-3 ">
          <Col md={1} className="recharge__paymentbox">
            <div style={{ height: "100%" }}>
              <Radio.Group
                onChange={(e) => {
                  localStorage.setItem("device", e.target.value);
                  onStateChange("selectedBiomatric", e.target.value);
                }}
                value={sharedState.selectedBiomatric}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 50,
                  flexDirection: "column",
                  height: "100%",
                }}
              >
                <Radio value="mantra">
                  <img src={MFS} height="50" width="50" />
                </Radio>

                <Radio value="morph">
                  <img src={morph} height="50" width="50" />
                </Radio>

                <Radio value="secu">
                  <img src={secu} height="50" width="50" />
                </Radio>
              </Radio.Group>
            </div>
          </Col>
          <Col md={7} className="recharge__paymentbox">
            <div className="row">
              <div className="col-md-6">
                <div className="mb-3">Mobile Number</div>
                <TextField
                  inputProps={{
                    inputMode: "numeric",
                    pattern: "[0-9]*",
                    maxLength: 10,
                  style: { fontSize: "24px", fontWeight: "bold" },
                  }}
                  onChange={(event) => {
                    ;
                    if (event.target.value) {
                      let value = event.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10)
                        onStateChange("mobile",value);
                    } else {
                      onStateChange("mobile", "");
                    }
                  }}
                  value={sharedState.mobile}
                  fullWidth
                  variant="standard"
                  label="Mobile Number *"
                  size="small"
                />
              </div>
              <div className="col-md-4">
                <div className="mb-3">Transact with Aadhaar ID</div>
                <FormControlLabel
                  control={
                    <Switch
                      checked={aadhaarEnabled}
                      onChange={handleAadhaarSwitch}
                    />
                  }
                />
              </div>
            </div>

            {aadhaarEnabled ? (
              <div className="row mt-3">
                <div className="mb-3">Enter Aadhaar VID</div>
                <TextField
                  inputProps={{
                    inputMode: "numeric",
                    pattern: "[0-9]*",
                    maxLength: 19,
                    style: { fontSize: "24px", fontWeight: "bold" },
                  }}
                  onChange={(event) => {
                    if (event.target.value) {
                      onStateChange(
                        "aadhar",
                        event.target.value
                          .replace(/\D/g, "")
                          .split(/(?:([\d]{4}))/g)
                          .filter((s) => s.length > 0)
                          .join("-")
                      );
                    }
                  }}
                  variant="standard"
                  placeholder="XXXX-XXXX-XXXX-XXXX"
                  size="small"
                  value={sharedState.aadhar}
                />
              </div>
            ) : (
              <div className="row mt-3">
                <div className="mb-3">Enter Aadhaar Number</div>
                <TextField
                  inputProps={{
                    inputMode: "numeric",
                    pattern: "[0-9]*",
                    maxLength: 14,
                    style: { fontSize: "24px", fontWeight: "bold" },
                  }}
                  onChange={(event) => {
                    if (event.target.value) {
                      // Replace non-digit characters and limit the length to 12 digits (Aadhaar standard)
                      let value = event.target.value
                        .replace(/\D/g, "")
                        .slice(0, 12);

                      // Format the value into 'xxxx-xxxx-xxxx' format
                      value = value.replace(
                        /(\d{4})(\d{4})(\d{0,4})/,
                        (match, p1, p2, p3) => {
                          if (p3) {
                            return `${p1}-${p2}-${p3}`;
                          } else if (p2) {
                            return `${p1}-${p2}`;
                          } else if (p1) {
                            return `${p1}`;
                          }
                          return match;
                        }
                      );

                      onStateChange("aadhar", value);
                    } else {
                      // Clear the value if the input is empty
                      onStateChange("aadhar", "");
                    }
                  }}
                  variant="standard"
                  placeholder="XXXX-XXXX-XXXX"
                  size="small"
                  value={sharedState.aadhar}
                />
              </div>
            )}
            <div className="row mt-3">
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
                )}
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
                    ? bankList.find((bank) => bank.id === sharedState.bankiin)
                    : null
                }
                onChange={(event, value) => {
                  setDropChnage(value.iinno);
                  if (value) {
                    onStateChange("bankiin", value.id);
                  } else {
                    onStateChange("bankiin", null);
                  }
                }}
              />

              <div className="mt-3">
                <Radio.Group
                  onChange={(e) => onStateChange("bankiin", e.target.value)}
                  value={sharedState.bankiin}
                  style={{
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {recentBanks &&
                    recentBanks.map((bank) => {
                      return (
                        <Radio value={bank.id}>
                          <img
                            src={
                              bank.icon
                                ? `https://totalaquaadvance.com/uploads/bank/${bank.icon}`
                                : bank
                            }
                            height="25"
                            width="25"
                          />
                        </Radio>
                      );
                    })}
                </Radio.Group>
              </div>
            </div>

            <div className="d-flex justify-content-around mt-3">
              <Button color="success" onClick={handleBalanceEnq}>
                Submit
              </Button>
              <Button color="danger" onClick={() => reset()}>
                Reset
              </Button>
            </div>
          </Col>
          <Col
            md={3}
            className="d-flex justify-content-center align-items-center recharge__paymentbox"
            style={{ padding: "32px 29px" }}
          >
            <div className="d-flex flex-column align-items-center">
              <h5>{sharedState.selectedBiomatric}</h5>
              {deviceState == "Scan Finger" ? (
                <LottiePlayer src={scannow} />
              ) : (
                <Fingerprint style={{ fontSize: 200 }} />
              )}

              <div>{deviceState}</div>
              <div className="mt-3">
                <small className="text-muted">
                  Recommended Fingerprint Strength is 40%
                </small>
              </div>
            </div>
          </Col>
        </Row>
        {isLoading && <Loader />}
        {popupConfig.status && (
          <ResponsePopup
            type={popupConfig.type}
            title={popupConfig.title}
            message={popupConfig.message}
            isOpen={popupConfig.status}
            toggle={(prev) => setPopupConfig({ ...prev, status: false })}
          />
        )}
        <Receipt
          isOpen={receiptConfig.open}
          status={receiptConfig.status}
          onClose={(prev) => setReceiptConfig({ ...prev, open: false })}
          title={receiptConfig.title}
          message={receiptConfig.message}
          details={receiptConfig.details}
        />
      </Container>
    </div>
  );
};

export default BalanceEnq;
