import React, { useEffect, useRef } from "react";
import { Badge, Carousel, Col, Table, Tag } from "antd";
import AppHeader from "../../Components/adminheader";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import {
  Button,
  FormControl,
  InputLabel,
  Input,
  InputAdornment,
  OutlinedInput,
} from "@mui/material";
import { CurrencyRupeeSharp, Label, Recycling } from "@mui/icons-material";
import { useQuery } from "@tanstack/react-query";
import { checkOperatorCircle, getPlan } from "../../service/planService";
import { useState } from "react";
import Loader from "../../Components/Loader";
import { getAllOperator } from "../../service/operatorService";
import { apiUrl } from "../../utils/constant";
import PlanComponent from "../../Components/PlansSelecter/PlanSelecter";
import { Container, Modal, ModalBody, ModalHeader, Row } from "reactstrap";
import { toast } from "react-toastify";
import "../../assets/css/Common.css";
import rechargeoffer from "../../assets/img/recharge-offer.jpg";
import ConfirmDetails from "../../Components/ConfirmDetails.jsx/ConfirmDetails";
import "./Recharge/postpaid.css";
import { useLocation } from "react-router-dom";
import {
  getUserRecentRecharges,
  postRecharge,
} from "../../service/RechargeService";
import Popup from "../../Components/alertPopup/AlertPopup";
import BasicTable from "../../Components/BasicTable/BasicTable";
import PaymentPage from "./Drawer/paymentPage";

const columns = [
  {
    accessorKey: "refid",
    header: "RefId",
  },
  {
    accessorKey: "operater",
    header: "Operator",
    cell: (row) => (
      <img
        src={`${apiUrl}/uploads/operatorimages/${row.row.original.operatorImage}`}
        height={30}
      />
    ),
    size: 80,
  },
  {
    accessorKey: "mobile",
    header: "Mobile",
    defaultSortOrder: "descend",
    sortingFn: (a, b) => a.original.mobile - b.original.mobile,
    cell: (row) => (
      <div>
        <span>
          {row.row.original.mobile} <br />{" "}
          <span className="text-muted" style={{ fontSize: 9 }}>
            {row.row.original.txnid}
          </span>
        </span>
      </div>
    ),
  },
  {
    accessorKey: "amount",
    header: "Amount",
    defaultSortOrder: "descend",
    sortingFn: (a, b) => a.original.amount - b.original.amount,
    cell: (row) => <div> ₹{row.row.original.amount}</div>,
    size: 80,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: (row) => (
      <div>
        <Tag
          color={
            row.row.original.status === "Success"
              ? "green"
              : row.row.original.status === "Failed"
              ? "red"
              : row.row.original.status === "Pending"
              ? "orange"
              : "blue"
          }
        >
          {row.row.original.status}
        </Tag>
      </div>
    ),
    size: 80,
  },
  {
    accessorKey: "createdDate",
    header: "Date",
    cell: (row) => <div>{formatDateString(row.row.original.createdDate)}</div>,
  },
];

function formatDateString(dateString) {
  const date = new Date(dateString);

  // Convert UTC to IST by adding 5 hours and 30 minutes
  const utcOffset = 5 * 60 + 30; // IST is UTC + 5:30
  date.setMinutes(date.getMinutes() + utcOffset);

  // Format the date and time
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12; // Convert 24-hour to 12-hour format
  const formattedHours = String(hours).padStart(2, "0");

  const formattedDate = `${day}-${month}-${year}`;
  const formattedTime = `${formattedHours}:${minutes}:${seconds} ${ampm}`;

  return `${formattedDate} ${formattedTime}`;
}
const Prepaid = () => {
  const [Loading, setLoading] = useState(false);
  const [mobileNumber, setMobileNumber] = useState("");
  const [amount, setAmount] = useState(0);
  const [operator, setOperator] = useState(null);
  const [operatorCode, setOperatorCode] = useState(null);
  const [circle, setCircle] = useState(null);
  const [cicleName, setCicleName] = useState(null);
  const [opratersOptions, setOpratersOptions] = useState([]);
  const [PlansData, setPlansData] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [confirmDetails, setConfirmDetails] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");
  const toggle = () => setIsOpen(!isOpen);
  const toggleConfirmDetails = () => {
    if (!amount) return toast.error("Please enter mobile number.");
    setConfirmDetails(!confirmDetails);
  };
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [recentRecharge, setRecentRecharge] = useState([]);
  const [alertInfo, setAlertInfo] = useState({
    status: "",
    txnid: "",
    amount: "",
    operator: "",
    message: "",
  });

  const openPopup = () => {
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
    reset();
  };

  function reset() {
    setAmount(0);
    setCircle(null);
    setMobileNumber("");
    setPlansData(null);
    setCicleName(null);
    setSelectedPlan("");
    setOperator(null);
    setAlertInfo({
      status: "",
      txnid: "",
      amount: "",
      operator: "",
      message: "",
    });
  }
  const scrollRef = useRef(null);
  const location = useLocation();

  const { categories, activeService, active } = location.state || {};

  const {
    isLoading: rechargeLoading,
    error: rechargeError,
    refetch: rechargeRefetch,
  } = useQuery({
    queryKey: ["recharges"],
    queryFn: async () => {
      try {
        const response = await getUserRecentRecharges();

        setRecentRecharge(response);
        return response;
      } catch (error) {
        setLoading(false);
      }
    },
    refetchOnWindowFocus: false,
  });

  const handleMouseDown = (e) => {
    const scrollContainer = scrollRef.current;
    scrollContainer.isDown = true;
    scrollContainer.startX = e.pageX - scrollContainer.offsetLeft;
    scrollContainer.scrollLeft = scrollContainer.scrollLeft;
  };

  const handleMouseUp = () => {
    const scrollContainer = scrollRef.current;
    scrollContainer.isDown = false;
  };

  const handleMouseMove = (e) => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer.isDown) return;
    e.preventDefault();
    const x = e.pageX - scrollContainer.offsetLeft;
    const walk = x - scrollContainer.startX;
    scrollContainer.scrollLeft = scrollContainer.scrollLeft - walk;
  };

  const handleMobileChange = (event) => {
    const { value } = event.target;
    if (value.length > 10) {
      return;
    }
    setMobileNumber(value);
    if (value.length === 10) {
      handleValidMobileNumber(value);
    }
  };
  const handleSetAmount = (event) => {
    const { value } = event.target;
    setAmount(value);
  };

  const handleValidMobileNumber = async (number) => {
    try {
      const operatorData = await checkOperatorCircle(number);
      setOperatorCode(operatorData);
      setCircle(operatorData.CircleCode);
      setCicleName(operatorData.Name);

      const _operator = opratersOptions.find(
        (operator) => operator.operatorCode == operatorData.serverOperater
      );
      setOperator(_operator);
      await autoHandleShowPlan(number, operatorData.CircleCode, operatorData);
    } catch (error) {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleShowPlan = async () => {
    try {
      setLoading(true);
      const operatorData = await getPlan(mobileNumber, circle, operatorCode);

      setPlansData(operatorData.RDATA[0]);
      toggle();
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const autoHandleShowPlan = async (mn, cl, op) => {
    try {
      setLoading(true);
      const operatorData = await getPlan(mn, cl, op);

      setPlansData(operatorData.RDATA[0]);
      toggle();
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleRecharge = async () => {
    try {
      setLoading(true);
      setConfirmDetails(false);

      const resp = await postRecharge({
        operatorCode: operator.operatorCode,
        mobileNumber: mobileNumber,
        service: activeService,
        amount: Number(amount),
        roffer: selectedPlan?.commissionAmount || 0,
        circle: cicleName,
        platform: "web",
      });

      if (resp.Status == "Success") {
        setAlertInfo({
          status: resp.Status,
          txnid: resp.result.txnid,
          amount: resp.result.amount,
          operator: {
            image: operator.operatorImage,
            id: resp.result.operator_id,
          },
        });
        openPopup();
      } else if (resp.Status == "Pending") {
        setAlertInfo({
          status: resp.Status,
          txnid: resp?.result?.txnid,
          amount: resp?.result?.amount,
          operator: {
            image: operator.operatorImage,
            id: resp.result.operator_id,
          },
        });
        openPopup();
      } else if (resp.Status == "Error") {
        setAlertInfo({
          status: resp.Status,
          txnid: resp.result.txnid,
          amount: resp.result.amount,
          message: resp.message,
          operator: {
            image: operator.operatorImage,
            id: resp.result.operator_id,
          },
        });
        openPopup();
      } else if (resp.Status == "Failed") {
        setAlertInfo({
          status: resp.Status,
          txnid: resp?.result?.txnid,
          amount: resp?.result?.amount,
          message: resp?.message,
          operator: {
            image: operator.operatorImage,
            id: resp.result?.operator_id,
          },
        });
        openPopup();
      }
    } catch (error) {
      setAlertInfo({
        status: "Error",
        txnid: "",
        amount: amount,
        operator: { image: operator.operatorImage, id: "" },
        message: error.response.data.message,
      });
      openPopup();
    } finally {
      setLoading(false);
      toggleConfirmDetails();

      setConfirmDetails(false);
      rechargeRefetch();
    }
  };

  const onChange = (pagination, filters, sorter, extra) => {
    console.log("params", pagination, filters, sorter, extra);
  };
  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["operator"],
    queryFn: async () => {
      try {
        const c_id = categories.find((cat) => cat.id == active).categoryCode;
        const response = await getAllOperator(c_id);
        const uniqueOperatorCodes = new Set();
        response.opraters.forEach((operator) => {
          if (operator.status === "ON") {
            uniqueOperatorCodes.add(operator.operatorCode);
          }
        });
        const uniqueOperators = Array.from(uniqueOperatorCodes).map(
          (operatorCode) => {
            return response.opraters.find(
              (operator) => operator.operatorCode === operatorCode
            );
          }
        );

        setOpratersOptions(uniqueOperators);
        return response;
      } catch (error) {
        setLoading(false);
      }
    },
    refetchOnWindowFocus: false,
  });

  const contentStyle = {
    margin: 0,
    height: "200px",
    color: "#fff",
    lineHeight: "2000px",
    textAlign: "center",
    background: "#364d79",
  };

  return (
    <>
      {isLoading && <Loader />}
      {Loading && <Loader />}
      <Container fluid>
        <div>
          {isPopupOpen && (
            <Popup
              isOpen={isPopupOpen}
              onClose={closePopup}
              status={alertInfo.status}
              txnid={alertInfo.txnid}
              amount={alertInfo.amount}
              operator={alertInfo.operator}
              message={alertInfo.message || ""}
            />
          )}
        </div>
        <Row>
          <div
            class="col-xxl-4 col-xl-4 col-lg-4 col-md-6"
            style={{ paddingLeft: 0 }}
          >
            <div class="recharge__paymentbox">
              <div class="mobile__recharge text-center">
                <h5
                  style={{
                    textAlign: "center",
                    padding: "15px",
                  }}
                >
                  Mobile Recharge/Prepaid
                </h5>

                <TextField
                  id="mobile-number"
                  type="text"
                  className="customButton"
                  label="Mobile Number"
                  variant="standard"
                  fullWidth
                  margin="normal"
                  value={mobileNumber}
                  onChange={handleMobileChange}
                />
                <Autocomplete
                  id="operator-select"
                  options={opratersOptions}
                  autoHighlight
                  getOptionLabel={(option) => option.name}
                  onChange={(event, newValue) => setOperator(newValue)}
                  value={operator}
                  InputLabelProps={{ shrink: operator }}
                  renderOption={(props, option) => (
                    <Box
                      component="li"
                      sx={{ "& > img": { mr: 2, flexShrink: 0 } }}
                      {...props}
                    >
                      <img
                        crossOrigin="anonymous"
                        src={`${apiUrl}/uploads/operatorimages/${option.operatorImage}`}
                        alt={option.name}
                        width="30"
                        height="30"
                        style={{ marginRight: "10px" }}
                      />
                      {option.name}
                    </Box>
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      variant="standard"
                      label="Select Operator"
                      InputLabelProps={{ shrink: operator }}
                      InputProps={{
                        ...params.InputProps,
                        startAdornment: (
                          <>
                            {operator && (
                              <InputAdornment position="end">
                                <img
                                  src={`${apiUrl}/uploads/operatorimages/${operator?.operatorImage}`}
                                  height={20}
                                />
                              </InputAdornment>
                            )}
                          </>
                        ),
                      }}
                    />
                  )}
                />

                <span className="float-start text-success">{cicleName}</span>

                <TextField
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <Button onClick={handleShowPlan}>Show Plan</Button>
                      </InputAdornment>
                    ),
                  }}
                  id="amount"
                  type="text"
                  label="Amount"
                  variant="standard"
                  onChange={handleSetAmount}
                  value={amount}
                  fullWidth
                  margin="normal"
                  style={{ color: "black" }}
                />
                <span style={{ color: "green", fontSize: "12px" }}>
                  {selectedPlan?.desc}
                </span>

                <div className="text-center mt-3">
                  <button
                    className="button"
                    type="primary"
                    variant="contained"
                    size={"large"}
                    onClick={() => toggleConfirmDetails()}
                  >
                    Continue recharge
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div
            className="col-xxl-8 col-xl-8 col-lg-8 col-md-6 opBox"
            style={{
              maxHeight: 372,
              overflowY: "auto",
              padding: isOpen ? 10 : 0,
            }}
          >
            {isOpen ? (
              <PlanComponent
                opName={operator?.name}
                circle={cicleName || ""}
                DATA={PlansData || []}
                setAmount={setAmount}
                toggle={toggle}
                setSelectedPlan={setSelectedPlan}
              />
            ) : (
              <BasicTable
                data={recentRecharge.slice(0, 5)}
                columns={columns}
                isFilters={true}
                filter={[]}
                isSeachable={false}
                isReport={false}
                ispagination={false}
              />
            )}
          </div>
        </Row>
      </Container>

      <Container fluid className="opBox mt-3">
        <Row className="p-2">
          <div className="text-center all_heads">
            <h5>Select an Operator</h5>
          </div>
        </Row>
        <Row>
          <div
            style={{ height: "120px" }}
            className="d-flex flex-nowrap align-items-center"
            ref={scrollRef}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
          >
            {[...opratersOptions].map((op) => {
              return (
                <div class="col-md-2 col-sm-4" onClick={() => setOperator(op)}>
                  <div className="opContainer">
                    <img
                      src={`${apiUrl}/uploads/operatorimages/${op.operatorImage}`}
                      alt={op.name}
                      width="50"
                      height="50"
                      style={{
                        border: `${
                          operator?.id === op?.id
                            ? "2px dotted BlanchedAlmond"
                            : ""
                        }`,
                        scale: `${operator?.id === op?.id ? "1.5" : ""}`,
                      }}
                    />
                  </div>
                  <div className="text-center text-capitalize mt-2">
                    {" "}
                    {op.name}
                  </div>
                </div>
              );
            })}
          </div>
        </Row>
      </Container>

      {confirmDetails && (
        <PaymentPage
          onConfirm={handleRecharge}
          open={confirmDetails}
          onClose={toggleConfirmDetails}
          number={mobileNumber}
          paymentAmount={amount}
          opimg={`${apiUrl}/uploads/operatorimages/${operator.operatorImage}`}
        />
      )}
    </>
  );
};

export default Prepaid;
