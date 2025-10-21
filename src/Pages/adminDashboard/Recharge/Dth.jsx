import React, { useEffect, useRef } from "react";
import { Badge, Carousel, Col, Table, Tag } from "antd";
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
import { useQuery } from "@tanstack/react-query";
import { checkOperatorCircle, checkUserInfo, getPlan } from "../../../service/planService";
import { useState } from "react";
import Loader from "../../../Components/Loader";
import { getAllOperator } from "../../../service/operatorService";
import { apiUrl } from "../../../utils/constant";
import PlanComponent from "../../../Components/PlansSelecter/PlanSelecter";
import { Container, Modal, ModalBody, ModalHeader, Row } from "reactstrap";
import { toast } from "react-toastify";
import "../../../assets/css/Common.css";
import rechargeoffer from "../../../assets/img/recharge-offer.jpg";
import ConfirmDetails from "../../../Components/ConfirmDetails.jsx/ConfirmDetails";
import { useLocation } from "react-router-dom";

import Popup from "../../../Components/alertPopup/AlertPopup";
import BasicTable from "../../../Components/BasicTable/BasicTable";
import { getUserRecentRecharges, postRecharge } from "../../../service/RechargeService";
import PaymentPage from "../Drawer/paymentPage";
const columns = [
  {
    accessorKey: "refid",
    header: "RefId",
  },
  {
    accessorKey: "operater",
    header: "Operator",
    cell: (row) => (

      <img src={`${apiUrl}/uploads/operatorimages/${row.row.original.operatorImage}`} height={30} />

    )
  },
  {
    accessorKey: "mobile",
    header: "Mobile",
    defaultSortOrder: "descend",
    sortingFn: (a, b) => a.original.mobile - b.original.mobile,
    cell: (row) => (

      <div><span>{row.row.original.mobile} <span className="text-muted" style={{ fontSize: 9 }}>{row.row.original.txnid}</span></span></div>

    )
  },
  {
    accessorKey: "amount",
    header: "Amount",
    defaultSortOrder: "descend",
    sortingFn: (a, b) => a.original.amount - b.original.amount,
    cell: (row) => (
      <div> 	₹{row.row.original.amount}</div>
    )
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: (row) => (

      <div>
        <Tag color={
          row.row.original.status === "Success" ? "green" :
            row.row.original.status === "Failed" ? "red" :
              row.row.original.status === "Pending" ? "orange" :
                "blue"
        }>
          {row.row.original.status}
        </Tag>
      </div>

    )

  },
  {
    accessorKey: "createdDate",
    header: "Date",
    cell: (row) => (
      <div>{formatDateString(row.row.original.createdDate)}</div>
    )
  },
];


function formatDateString(dateString) {
  const date = new Date(dateString);

  // Extracting date components
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are zero-based
  const year = date.getFullYear();

  // Extracting time components
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  // Determine AM/PM
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12; // Convert 0 to 12 for 12 AM
  const formattedHours = String(hours).padStart(2, '0');

  // Formatting date and time
  const formattedDate = `${day}-${month}-${year}`;
  const formattedTime = `${formattedHours}:${minutes}:${seconds} ${ampm}`;

  return `${formattedDate} ${formattedTime}`;
}

const DTH = () => {
  const [Loading, setLoading] = useState(false);
  const [mobileNumber, setMobileNumber] = useState("");
  const [amount, setAmount] = useState(0);
  const [operator, setOperator] = useState(null);
  const [operatorCode, setOperatorCode] = useState(null);
  const [circle, setCircle] = useState(null);
  const [userName, setUserName] = useState(null);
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
    setUserName(null);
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

  const operatorLengthMap = {
    "Airtel DTH": 10,
    "Dish TV": 11,
    "Tata Play": 10,
    "Videocon D2H": 9,
    "Sun Direct TV": 11,
  };
  
  const handleMobileChange = (event) => {
    debugger
    const { value } = event.target;
    const opName = operator.name; // Replace with your state or prop holding the selected operator.
  
    const requiredLength = operatorLengthMap[opName] || 0;
  
    setMobileNumber(value.trim());
  
    if (value.trim().length === requiredLength) {
      handleValidMobileNumber(value);
    }
  };

  const handleSetAmount = (event) => {

    const { value } = event.target;
    setAmount(value);
  };

  const handleValidMobileNumber = async (number) => {
    try {
      setLoading(true);
      const Data = await checkUserInfo(operator, number);

      setUserName(Data.DATA);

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
        roffer: 0,
        circle: "",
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
          txnid: resp.result.txnid,
          amount: resp.result.amount,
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
          message: resp.result.message,
          operator: {
            image: operator.operatorImage,
            id: resp.result.operator_id,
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

        const c_id = categories.find((cat) => cat.id == active).categoryCode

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
  if (isLoading) return <Loader />;
  if (Loading) return <Loader />;

  if (error) {
  }

  const contentStyle = {
    margin: 0,
    height: "250px",
    color: "#fff",
    lineHeight: "250px",
    textAlign: "center",
    background: "#364d79",
  };

  return (
    <>
      <Container fluid className="mb-4">
        {/* <Row>
          <div className="col-md-8">
            <Carousel
              autoplay
              arrows
              dots={false}
              effect="fade"
              waitForAnimate={true}
            >
              <div>
                <h3 style={contentStyle}>1</h3>
              </div>
              <div>
                <h3 style={contentStyle}>2</h3>
              </div>
              <div>
                <h3 style={contentStyle}>3</h3>
              </div>
              <div>
                <h3 style={contentStyle}>4</h3>
              </div>
            </Carousel>
          </div>
          <div className="col-md-4 opBox">
            <h3>Updates</h3>
          </div>
        </Row> */}
      </Container>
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
                  DTH Recharge
                </h5>

                <Autocomplete
                  id="operator-select"
                  options={opratersOptions}
                  autoHighlight
                  getOptionLabel={(option) => option.name}
                  onChange={(event, newValue) => setOperator(newValue)}
                  value={operator}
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



                {operator && <TextField
                  id="mobile-number"
                  type="text"
                  className="customButton"
                  label="DTH Number"
                  variant="standard"
                  fullWidth
                  margin="normal"
                  value={mobileNumber}
                  onChange={handleMobileChange}
                />}

              {userName && <>
                <span className="float-start text-success">{userName.Name}</span>
                <span className="float-end text-success">{userName.Balance}</span>
              </>}

                {(operator && mobileNumber) && <><FormControl fullWidth sx={{ mt: 1, mb: 1 }} variant="standard">
               
                  <TextField
                    endAdornment={
                      <InputAdornment position="end">
                        <Button onClick={handleShowPlan}>Show Plan</Button>
                      </InputAdornment>
                    }
                    id="amount"
                    type="number"
                    label="Amount"
                    variant="standard"
                    onChange={handleSetAmount}
                    value={amount}
                    fullWidth
                    margin="normal"
                    style={{ color: "black" }}
                  />


                  
                </FormControl>

                  <div className="text-center mt-3">
                    <Button
                      type="primary"
                      variant="contained"
                      size={"large"}
                      onClick={() => toggleConfirmDetails()}
                    >
                      Continue recharge
                    </Button>
                  </div>
                </>
                }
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
            <BasicTable
              data={recentRecharge}
              columns={columns}
              isFilters={true}
              filter={[]}
              isSeachable={false}
              isReport={true}
            />
          </div>
        </Row>
      </Container>

      <Container fluid className="opBox" style={{ marginTop: "30px" }}>
        <Row className="p-4">
          <div className="text-center all_heads">
            <h5>Select an Operator</h5>
          </div>
        </Row>
        <Row>
          <div
            className="overflow-scroll d-flex flex-nowrap"
            ref={scrollRef}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
          >
            {[...opratersOptions].map((op) => {
              return (
                <div class="col-md-2 col-sm-4" style={{ marginBottom: "45px" }}>
                  <div className="opContainer">
                    <img
                      src={`${apiUrl}/uploads/operatorimages/${op.operatorImage}`}
                      alt={op.name}
                      width="60"
                      height="60"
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

      <Container
        fluid
        className="table-container"
        style={{ marginTop: "30px" }}
      ></Container>

      {isOpen && (
        <Modal isOpen={isOpen} toggle={toggle} size="xl" centered>
          <ModalHeader toggle={toggle}>Plans</ModalHeader>
          <ModalBody style={{ minHeight: "600px" }}>
            <PlanComponent
              DATA={PlansData}
              setAmount={setAmount}
              toggle={toggle}
              setSelectedPlan={setSelectedPlan}
            />
          </ModalBody>
        </Modal>
      )}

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

export default DTH;
