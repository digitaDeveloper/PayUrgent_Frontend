import React, { useRef } from "react";
import { Carousel, Table } from "antd";
import AppHeader from "../../../Components/adminheader";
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
import { checkOperatorCircle, getPlan } from "../../../service/planService";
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
import "./postpaid.css";
const resp = {
  ERROR: "0",
  STATUS: "0",
  Operator: "RELIANCE JIO",
  Circle: "CHHATISGARH",
  RDATA: {
    FULLTT: [
      {
        rs: 149,
        validity: "20 Days",
        desc: "1 GB/day data + Unlimited calls + 100 SMS/day + JioTV, JioCinema, JioSecurity, JioCloud app subscriptions",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 155,
        validity: "28 Days",
        desc: "2GB data + Unlimited calls to all networks + 300 SMS+JioTV, JioCinema, JioNews, JioSecurity, JioCloud App Subscriptions.",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 179,
        validity: "24 Days",
        desc: "1GB data/day + Unlimited calls to all networks + 100 SMS/day + JioTV, JioCinema, JioNews, JioSecurity, JioCloud App Subscriptions.",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 199,
        validity: "23 Days",
        desc: " 1.5GB/day data + Unlimited calls to all networks+ 100 SMS/day + JioTV, JioCinema, JioNews, JioSecurity, JioCloud App Subscriptions.",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 209,
        validity: "28 Days",
        desc: " 1GB/day data + Unlimited calls to all networks+ 100 SMS/day + JioTV, JioCinema, JioNews, JioSecurity, JioCloud App Subscriptions.",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 219,
        validity: "14 Days",
        desc: "3 GB/day data + Unlimited calls + 100 SMS/day + JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 239,
        validity: "28 Days",
        desc: "1.5 GB/day data + Unlimited calls + 100 SMS/day + JioTV, JioCinema, JioSecurity, JioCloud app subscriptions",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 249,
        validity: "23 Days",
        desc: "2 GB/day data + Unlimited calls + 100 SMS/day + JioTV, JioCinema, JioSecurity, JioCloud app subscriptions",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 259,
        validity: "1 Months",
        desc: "1.5 GB/day data + Unlimited calls + 100 SMS/day + JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 296,
        validity: "30 Days",
        desc: "25 GB data + Unlimited calls to all networks  + 100 SMS/day + JioTV, JioCinema, JioNews, JioSecurity, JioCloud App Subscriptions.",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 299,
        validity: "28 Days",
        desc: "2GB/day data + Unlimited calls to all networks + 100 SMS/day + JioTV, JioCinema, JioNews, JioSecurity, JioCloud App Subscriptions.",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 349,
        validity: "30 Days",
        desc: "2.5 GB/day data + Unlimited calls + 100 SMS/day + JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 395,
        validity: "84 Days",
        desc: "6GB data + Unlimited calls to all networks + 1000 SMS + JioTV, JioCinema, JioNews, JioSecurity, JioCloud App Subscriptions.",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 399,
        validity: "28 Days",
        desc: "3 GB/day data + Unlimited calls + 100 SMS/day + JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 479,
        validity: "56 Days",
        desc: " 1.5GB/day data + Unlimited calls to all networks + 100 SMS/day + JioTV, JioCinema, JioNews, JioSecurity, JioCloud App Subscriptions.",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 533,
        validity: "56 Days",
        desc: " 2GB/day data + Unlimited calls to all networks + 100 SMS/day + JioTV, JioCinema, JioNews, JioSecurity, JioCloud App Subscriptions.",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 666,
        validity: "84 Days",
        desc: "1.5GB/day data + Unlimited calls to all networks + 100 SMS/day + JioTV, JioCinema, JioNews, JioSecurity, JioCloud App Subscriptions.",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 719,
        validity: "84 Days",
        desc: " 2GB/day data + Unlimited calls to all networks + 100 SMS/day + JioTV, JioCinema, JioNews, JioSecurity, JioCloud App Subscriptions.",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 749,
        validity: "90 Days",
        desc: "2 GB/day + 100 MB data + Unlimited calls + 100 SMS/day + JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 866,
        validity: "84 days",
        desc: "2 GB/day data + Unlimited calls + 100 SMS/day + Swiggy, JioTV, JioCinema, JioCloud apps subscriptions",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 999,
        validity: "84 Days",
        desc: "3 GB/day data + Unlimited calls + 100 SMS/day + JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 1559,
        validity: "336 Days",
        desc: " 24GB data + Unlimited calls to all networks + 3600 SMS + JioTV, JioCinema, JioNews, JioSecurity, JioCloud App Subscriptions.",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 2545,
        validity: "336 Days",
        desc: "1.5GB data/day + Unlimited calls to all networks + 100SMS/day + JioTV, JioCinema, JioNews, JioSecurity, JioCloud App Subscriptions.",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 2999,
        validity: "365 Days",
        desc: "2.5 GB/day data + Unlimited calls + 100 SMS/day + JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 3225,
        validity: "365 Days",
        desc: "2 GB/day data + Unlimited calls + 100 SMS/day + ZEE5, JioTV, JioCinema, JioCloud apps subscriptions",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 3226,
        validity: "365 Days",
        desc: "2 GB/day data + Unlimited calls + 100 SMS/day + Sony LIV, JioTV, JioCinema, JioCloud apps subscriptions",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 3227,
        validity: "365 Days",
        desc: "2 GB/day data + Unlimited calls + 100 SMS/day + Prime Video Mobile Edition, JioTV, JioCinema, JioCloud apps subscriptions",
        Type: "NEW ALL-IN-ONE",
      },
      {
        rs: 3662,
        validity: "365 Days",
        desc: "2.5 GB/day data + Unlimited calls + 100 SMS/day + Sony LIV, ZEE5, JioTV, JioCinema, JioCloud apps subscriptions",
        Type: "NEW ALL-IN-ONE",
      },
    ],
    TOPUP: [
      {
        rs: 10,
        validity: "Unlimited",
        desc: "7.47 Talktime,7.47 Talktime",
        Type: "Talktime",
      },
      {
        rs: 20,
        validity: "Unlimited",
        desc: "14.95 Talktime,14.95 Talktime",
        Type: "Talktime",
      },
      {
        rs: 50,
        validity: "Unlimited",
        desc: "39.37 Talktime,39.37 Talktime",
        Type: "Talktime",
      },
      {
        rs: 100,
        validity: "Unlimited",
        desc: "81.75 Talktime,81.75 Talktime",
        Type: "Talktime",
      },
      {
        rs: 500,
        validity: "Unlimited",
        desc: "420.73 Talktime,420.73 Talktime",
        Type: "Talktime",
      },
      {
        rs: 1000,
        validity: "Unlimited",
        desc: "844.46 Talktime,844.46 Talktime",
        Type: "Talktime",
      },
    ],
    DATA: [
      {
        rs: 15,
        validity: "Valid Till Base Pack",
        desc: "1GB  Data  [This recharge will get failed, if there is no active pack on your number]",
        Type: "Data Pack",
      },
      {
        rs: 19,
        validity: "Valid Till Base Pack",
        desc: "1.5 GB  Data  [This recharge will get failed, if there is no active pack on your number]",
        Type: "Data Pack",
      },
      {
        rs: 25,
        validity: "Valid Till Base Pack",
        desc: "2GB  Data  [This recharge will get failed, if there is no active pack on your number]",
        Type: "Data Pack",
      },
      {
        rs: 29,
        validity: "Valid Till Base Pack",
        desc: "2.5 GB  Data  [This recharge will get failed, if there is no active pack on your number]",
        Type: "Data Pack",
      },
      {
        rs: 61,
        validity: "(existing)",
        desc: "6 GB  Data  ",
        Type: "Data Pack",
      },
      {
        rs: 121,
        validity: "Valid Till Base Pack",
        desc: "12GB  Data [This recharge will get failed, if there is no active pack on your number]",
        Type: "Data Pack",
      },
      {
        rs: 123,
        validity: "(28 days)",
        desc: "0.5 GB/day data + Unlimited calls + 300 SMS + JioSaavn, JioCinema apps subscriptions  ",
        Type: "Data Pack",
      },
      {
        rs: 181,
        validity: "30 Days",
        desc: "30GB  Data [This recharge will get failed, if there is no active pack on your number]",
        Type: "Data Pack",
      },
      {
        rs: 222,
        validity: "existing",
        desc: "50 GB data",
        Type: "Data Pack",
      },
      {
        rs: 241,
        validity: "30 Days",
        desc: "40GB  Data [This recharge will get failed, if there is no active pack on your number]",
        Type: "Data Pack",
      },
      {
        rs: 301,
        validity: "30 Days",
        desc: "50 GB data",
        Type: "Data Pack",
      },
      {
        rs: 444,
        validity: "60 Days",
        desc: "100 GB data",
        Type: "Data Pack",
      },
      {
        rs: 555,
        validity: "55 Days",
        desc: "55 GB data + JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "Data Pack",
      },
      {
        rs: 667,
        validity: "90 Days",
        desc: "150 GB data",
        Type: "Data Pack",
      },
      {
        rs: 2878,
        validity: "365 Days",
        desc: "2 GB/day data",
        Type: "Data Pack",
      },
    ],
    SMS: null,
    RATE_CUTTER: null,
    TwoG: null,
    Romaing: [
      {
        rs: 501,
        validity: "28 Days",
        desc: "424.58 Talktime for ISD calling",
        Type: "International",
      },
    ],
    COMBO: null,
    FRC: [
      {
        rs: 151,
        validity: "existing",
        desc: "8 GB data + Disney+ Hotstar Mobile (3 months) apps subscriptions",
        Type: "FRC/non-Prime",
      },
      {
        rs: 333,
        validity: "28 Days",
        desc: "1.5 GB/day data + Unlimited calls + 100 SMS/day + Disney+ Hotstar Mobile (3 months), JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "FRC/non-Prime",
      },
      {
        rs: 499,
        validity: "28 Days",
        desc: "2 GB/day data + Unlimited calls + 100 SMS/day + Disney+ Hotstar Mobile (12 months), JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "FRC/non-Prime",
      },
      {
        rs: 555,
        validity: "55 Days",
        desc: "55 GB data + Disney+ Hotstar Mobile (12 months), JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "FRC/non-Prime",
      },
      {
        rs: 583,
        validity: "56 Days",
        desc: "1.5 GB/day data + Unlimited calls + 100 SMS/day + Disney+ Hotstar Mobile (3 months), JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "FRC/non-Prime",
      },
      {
        rs: 601,
        validity: "28 Days",
        desc: "3 GB/day + 6 GB data + Unlimited calls + 100 SMS/day + Disney+ Hotstar Mobile (12 months), JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "FRC/non-Prime",
      },
      {
        rs: 659,
        validity: "56 Days",
        desc: "1.5 GB/day data + Disney+ Hotstar Mobile (12 months), JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "FRC/non-Prime",
      },
      {
        rs: 799,
        validity: "56 Days",
        desc: "2 GB/day data + Unlimited calls + 100 SMS/day + Disney+ Hotstar Mobile (12 months), JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "FRC/non-Prime",
      },
      {
        rs: 1066,
        validity: "84 Days",
        desc: "2 GB/day + 5 GB data + Unlimited calls + 100 SMS/day + Disney+ Hotstar Mobile (12 months), JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "FRC/non-Prime",
      },
      {
        rs: 1499,
        validity: "84 Days",
        desc: "2 GB/day data + Unlimited calls + 100 SMS/day + Disney+ Hotstar Premium (12 months), JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "FRC/non-Prime",
      },
      {
        rs: 2999,
        validity: "365 Days",
        desc: "2.5 GB/day data + Unlimited calls + 100 SMS/day + Disney+ Hotstar Mobile (12 months), JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "FRC/non-Prime",
      },
      {
        rs: 4199,
        validity: "365 Days",
        desc: "3 GB/day data + Unlimited calls + 100 SMS/day + Disney+ Hotstar Premium (12 months), JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "FRC/non-Prime",
      },
    ],
    JioPhone: [
      {
        rs: 26,
        validity: "28 Days",
        desc: "2 GB data[This recharge will only work in JioPhone]",
        Type: "JioPhone",
      },
      {
        rs: 62,
        validity: "28 Days",
        desc: "6 GB data[This recharge will only work in JioPhone]",
        Type: "JioPhone",
      },
      {
        rs: 75,
        validity: "23 Days",
        desc: "100 MB/Day + 200MB data + Unlimited calls + 50 SMS + JioTV, JioCinema, JioSecurity, JioCloud app subscriptions",
        Type: "JioPhone",
      },
      {
        rs: 86,
        validity: "28 Days",
        desc: "0.5 GB/day data[ This recharge will only work in JioPhone ]",
        Type: "JioPhone",
      },
      {
        rs: 91,
        validity: "28 Days",
        desc: "100 MB/day + 200 MB data + Unlimited calls + 50 + JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "JioPhone",
      },
      {
        rs: 122,
        validity: "28 Days",
        desc: "1 GB/day data",
        Type: "JioPhone",
      },
      {
        rs: 125,
        validity: "23 Days",
        desc: "0.5 GB/day data + Unlimited calls + 300 SMS + JioTV, JioCinema, JioSecurity, JioCloud app subscriptions",
        Type: "JioPhone",
      },
      {
        rs: 152,
        validity: "28 Days",
        desc: "0.5 GB/day data + Unlimited calls + 300 SMS + JioTV, JioCinema, JioSecurity, JioCloud app subscriptions",
        Type: "JioPhone",
      },
      {
        rs: 182,
        validity: "28 Days",
        desc: "2 GB/day data",
        Type: "JioPhone",
      },
      {
        rs: 186,
        validity: "28 Days",
        desc: "1 GB/day data + Unlimited calls + 100 SMS/day + JioTV, JioCinema, JioSecurity, JioCloud app subscriptions",
        Type: "JioPhone",
      },
      {
        rs: 223,
        validity: "28 Days",
        desc: "2 GB/day data + Unlimited calls + 100 SMS/day + JioTV, JioCinema, JioSecurity, JioCloud apps subscriptions",
        Type: "JioPhone",
      },
      {
        rs: 895,
        validity: "(336 (28 days * 12 cycles))",
        desc: "2 GB/28 days data + Unlimited calls + 50 SMS/28 days + JioTV, JioCinema, JioSecurity, JioCloud app subscriptions",
        Type: "JioPhone",
      },
    ],
    STV: null,
  },
  MESSAGE: "Operator Plan Successfully",
};

const tableData = [
  {
    key: "1",
    refId: "Plan A",
    operator: "10",
    mobile: "8218573836",
    amount: "30",
    status: "Active",
  },
  {
    key: "2",
    refId: "Plan B",
    operator: "20",
    mobile: "7218573836",
    amount: "60",
    status: "Inactive",
  },
  {
    key: "3",
    refId: "Plan B",
    operator: "20",
    mobile: "7218573836",
    amount: "60",
    status: "Inactive",
  },
  {
    key: "4",
    refId: "Plan B",
    operator: "20",
    mobile: "7218573836",
    amount: "60",
    status: "Inactive",
  },
  {
    key: "5",
    refId: "Plan B",
    operator: "40",
    mobile: "6218573836",
    amount: "60",
    status: "Inactive",
  },
];

const columns = [
  {
    title: "RefId",
    dataIndex: "refId",
    key: "refId",
    showSorterTooltip: {
      target: "full-header",
    },
  },
  {
    title: "Operator",
    dataIndex: "operator",
    key: "operator",
  },
  {
    title: "Mobile",
    dataIndex: "mobile",
    key: "mobile",
    defaultSortOrder: "descend",
    sorter: (a, b) => a.mobile - b.mobile,
  },
  {
    title: "Amount",
    dataIndex: "amount",
    key: "amount",
    defaultSortOrder: "descend",
    sorter: (a, b) => a.amount - b.amount,
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
  },
];

const Postpaid = () => {
  const [Loading, setLoading] = useState(false);
  const [mobileNumber, setMobileNumber] = useState("");
  const [amount, setAmount] = useState(0);
  const [operator, setOperator] = useState(null);

  const [operatorCode, setOperatorCode] = useState(null);
  const [circle, setCircle] = useState(null);
  const [opratersOptions, setOpratersOptions] = useState([]);
  const [PlansData, setPlansData] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [confirmDetails, setConfirmDetails] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");
  const toggle = () => setIsOpen(!isOpen);
  const toggleConfirmDetails = () => setConfirmDetails(!confirmDetails);

  const scrollRef = useRef(null);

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
    const operatorData = await checkOperatorCircle(number);
    setOperatorCode(operatorData.OpCode);
    setCircle(operatorData.CircleCode);
    const _operator = opratersOptions.find((operator) =>
      operator.name.includes(operatorData.Operator.toLowerCase())
    );
    setOperator(_operator);
  };

  const handleShowPlan = async () => {
    try {
      const operatorData = await getPlan(circle, operatorCode);

      setPlansData(resp.RDATA);
      toggle();
    } catch (error) {
      console.log(error);
    }
  };
  const onChange = (pagination, filters, sorter, extra) => {
    console.log("params", pagination, filters, sorter, extra);
  };

  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["operator"],
    queryFn: async () => {
      try {
        const response = await getAllOperator("578");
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
  if (error) {
  }

  return (
    <>
      <Container style={{padding: 0}}>
        <Row>
          <div class="col-xxl-8 col-xl-8 col-lg-8 col-md-6">
            <div class="recharge__paymentbox">
              <div class="mobile__recharge text-center">
                <h5
                  style={{
                    textAlign: "center",
                    padding: "15px",
                  }}
                >
                  Mobile Recharge/Postpaid
                </h5>

                <TextField
                  id="mobile-number"
                  type="number"
                  className="customButton"
                  label="Mobile Number"
                  variant="outlined"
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
                  renderOption={(props, option) => (
                    <Box
                      component="li"
                      sx={{ "& > img": { mr: 2, flexShrink: 0 } }}
                      {...props}
                    >
                      <img
                        crossOrigin="anonymous"
                        src={`http://3.110.208.51:3001/uploads/operatorimages/${option.operatorImage}`}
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
                      variant="outlined"
                      label="Choose Operator"
                      inputProps={{
                        ...params.inputProps,
                      }}
                    />
                  )}
                />

                <Autocomplete
                sx={{ mt: 1, mb: 1 }}
                id="operator-select"
                options={ [
                  { name: "Delhi/NCR", val: 1 },
                  { name: "Mumbai", val: 2 },
                  { name: "Kolkata", val: 3 },
                  { name: "Maharashtra", val: 4 },
                  { name: "Andhra Pradesh", val: 5 },
                  { name: "Tamil Nadu", val: 6 },
                  { name: "Karnataka", val: 7 },
                  { name: "Gujarat", val: 8 },
                  { name: "Uttar Pradesh (E)", val: 9 },
                  { name: "Madhya Pradesh", val: 10 },
                  { name: "Uttar Pradesh (W)", val: 11 },
                  { name: "West Bengal", val: 12 },
                  { name: "Rajasthan", val: 13 },
                  { name: "Kerala", val: 14 },
                  { name: "Punjab", val: 15 },
                  { name: "Haryana", val: 16 },
                  { name: "Bihar & Jharkhand", val: 17 },
                  { name: "Orissa", val: 18 },
                  { name: "Assam", val: 19 },
                  { name: "North East", val: 20 },
                  { name: "Himachal Pradesh", val: 21 },
                  { name: "Jammu & Kashmir", val: 22 },
                  { name: "Chennai", val: 23 }
              ]}
                autoHighlight
                getOptionLabel={(option) => option.name}
                onChange={(event, newValue) => setCircle(newValue)}
                value={circle}
                renderOption={(props, option) => (
                  <Box
                    component="li"
                    sx={{ "& > img": { mr: 2, flexShrink: 0 } }}
                    {...props}
                  >
                    {option.name}
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    variant="outlined"
                    label="Choose Circle"
                    inputProps={{
                      ...params.inputProps,
                    }}
                  />
                )}
              />

                <div className="text-center mt-3">
                  <Button
                    type="primary"
                    variant="contained"
                    size={"large"}
                    onClick={() => toggleConfirmDetails()}
                  >
                    Continue To Pay Bill
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-6">
            <Carousel
              autoplay
              arrows
              dots={false}
              effect="fade"
              waitForAnimate={true}
            >
              <div>
                <img src={rechargeoffer} />
              </div>
              <div>
                <img src={rechargeoffer} />
              </div>
              <div>
                <img src={rechargeoffer} />
              </div>
              <div>
                <img src={rechargeoffer} />
              </div>
            </Carousel>
          </div>
        </Row>
      </Container>

      <Container className="opBox" style={{ marginTop: "30px" }}>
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
            {[...opratersOptions, ...opratersOptions].map((op) => {
              return (
                <div class="col-md-2 col-sm-4" style={{ marginBottom: "45px" }}>
                  <div className="opContainer">
                    <img
                      src={`https://www.easemydeal.com/assets/image/recharge/oprater/svg-operator/airtel.svg`}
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

      <Container className="table-container" style={{ marginTop: "30px" }}>
        <Table
          dataSource={tableData}
          columns={columns}
          onChange={onChange}
          showSorterTooltip={{ target: "sorter-icon" }}
        />

        {isOpen && (
          <Modal isOpen={isOpen} toggle={toggle} size="xl" centered>
            <ModalHeader toggle={toggle}>Plans</ModalHeader>
            <ModalBody>
              <PlanComponent
                DATA={PlansData}
                setAmount={setAmount}
                toggle={toggle}
                setSelectedPlan={setSelectedPlan}
              />
            </ModalBody>
          </Modal>
        )}

        {selectedPlan && (
          <ConfirmDetails
            open={confirmDetails}
            toggle={toggleConfirmDetails}
            details={selectedPlan}
          />
        )}
      </Container>
    </>
  );
};

export default Postpaid;
