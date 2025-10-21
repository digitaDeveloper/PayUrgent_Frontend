import React, { useState, useEffect } from "react";
import { getFundsOn } from "../../../service/transection";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";

import { BsEye, BsPlus } from "react-icons/bs";
import {
  Box,
  Button,
  Tab,
  Tabs,
  Typography,
  Autocomplete,
  TextField,
} from "@mui/material";
import { getCreditsData, getUser } from "../../../service/transection";
import { addTranx, getAllTranx } from "../../../service/transection";
import moment from "moment";

import Loader from "../../../Components/Loader";

const ManageFundTransfer = () => {
  const [selectedFund, setSelectedFund] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedPaymentType, setSelectedPaymentType] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [amount, setAmount] = useState("");
  const [creditAmount, setCreditAmount] = useState("");
  const [totalAmount, setTotalAmount] = useState(0);
  const [remarks, setRemarks] = useState("");
  const [commission, setCommission] = useState("");
  const [_password, setPassword] = useState("");
  const [OperatorId, setOperatorId] = useState("");
  const [bankFund, setBankFund] = useState("");
  const [fundsData, setFundsData] = useState([]);
  const [userData, setUserData] = useState([]);
  const [creditData, setCreditData] = useState([]);
  const [Loading, setLoading] = useState(false);
  const [value, setValue] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleRecivedCredit = (row) => {
    if (row) {
      if (row.total) {
        setAmount(row.total);
        setSelectedUser(row.userId);
      }
    }
  };

  const handleFund = async (event, value) => {
    if (!amount) {
      toast.error("First enter amount");
      return;
    }
    setSelectedFund(value);
  };

  const handleUser = async (event, value) => {
    setSelectedUser(value);
  };

  const handleCreditUser = async (event, value) => {
    setSelectedUser(value);
  };

  const handlePaymentType = async (event, value) => {
    setSelectedPaymentType(value);
  };

  const reset = () => {
    setSelectedPaymentType("");
    setSelectedFund("");
    setAmount("");
    setCommission("");
    setSelectedUser("");
    setOperatorId("");
    setRemarks("");
  };

  const handleSubmit = async (type, tranxType) => {
    const emptyFields = [];
    setLoading(true);
    if (!selectedFund) emptyFields.push("Fund");
    if (!selectedUser) emptyFields.push("User");
    if (!amount) emptyFields.push("Amount");
    if (!_password) emptyFields.push("Password");
    if (selectedFund === "436") {
      const randomNum = Math.floor(Math.random() * 100) + 1;
      setOperatorId(randomNum.toString());
    } else {
      if (!OperatorId) emptyFields.push("OperatorId");
    }

    if (emptyFields.length > 0) {
      toast.error(
        `Please fill in the following fields: ${emptyFields.join(", ")}`
      );
      setLoading(false);
      return;
    }
    const payload = {
      userId: selectedUser,
      fundType: selectedFund,
      amount: amount,
      commission: Number(totalAmount) - Number(amount) || 0,
      remarks: remarks,
      operatorId: OperatorId,
      totalAmount: totalAmount,
      status: type,
    };

    try {
      await addTranx(payload);
      reset();
      refetch();
      setLoading(false);
      toast.success("Data Saved Successfully.");
    } catch (error) {
      setLoading(false);
      toast.error(error?.response?.data?.message);
    }
  };

  useEffect(() => {
    calculateTotalAmount();
  }, [amount, commission, selectedPaymentType]);

  const calculateTotalAmount = () => {
    let newTotalAmount = 0;
    if (selectedPaymentType === "commission") {
      newTotalAmount =
        Number(amount) + (Number(amount) * Number(commission)) / 100 || 0;
    } else {
      newTotalAmount =
        Number(amount) - (Number(amount) * Number(commission)) / 100 || 0;
    }
    setTotalAmount(newTotalAmount);
  };

  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["categorys"],
    queryFn: async () => {
      try {
        const transactionData = await getAllTranx();
        const response = await getFundsOn();
        const creditData = await getCreditsData();
        setCreditData(creditData.credits);
        const users = await getUser();
        let _dataUser = [];
        if (users.users.length > 0) {
          users.users.forEach((user) => {
            _dataUser.push({
              showvalue:
                user?.userUniqueId +
                " " +
                user?.fullName +
                "(" +
                user.phoneNumber +
                ")",
              value: user?.userUniqueId,
              wallet: user?.wallet,
              userUniqueId: user?.userUniqueId,
            });
          });
        }
        setUserData(_dataUser);
        
        const fundsData = response.fund;
        let _data = [];
        if (fundsData.length > 0) {
          fundsData.forEach((user) => {
            if (user.fundType === "CREDIT" || user.fundType === "CASH") {
              _data.push({
                showvalue: user?.name,
                value: user?.fundCode,
              });
            }
          });
          setFundsData(_data);

          let _data1 = [];
          fundsData.forEach((user) => {
            if (
              user.fundType === "CREDIT" ||
              user.fundType === "CASH" ||
              user.fundType === "WALLET"
            ) {
              _data1.push({
                showvalue: user?.name,
                value: user?.fundCode,
              });
            }
          });
          setBankFund(_data1);
        }
        if (transactionData.transaction.length > 0) {
          transactionData.transaction = transactionData.transaction.map(
            (item) => ({
              ...item,
              createdDate: moment(item.createdDate).format(
                "DD/MM/YYYY hh:mm:ss a"
              ),
            })
          );
        }
        return transactionData.transaction;
      } catch (error) {
        toast.error("Something went wrong!");
      }
    },
    refetchOnWindowFocus: true,
  });

  if (isLoading) return <Loader />;
  if (error) {
    return toast.error("Something went wrong!");
  }

  return (
    <>
      <Tabs
        value={value}
        onChange={handleChange}
        indicatorColor="primary"
        textColor="primary"
        variant="scrollable"
        scrollButtons="auto"
      >
        <Tab label="Fund Transfer" />
        <Tab label="Credit Recieve" />
      </Tabs>
      {value === 0 && (
        <>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              mt: 3,
              mb: 2,
              flexWrap: "wrap",
            }}
          >
            <Autocomplete
              size="small"
              sx={{ width: "350px" }}
              value={selectedUser}
              onChange={handleUser}
              options={userData.map((user) => user.value)}
              getOptionLabel={(option) =>
                userData.find((user) => user.value === option)?.showvalue || ""
              }
              renderInput={(params) => (
                <TextField {...params} label="Select User" variant="outlined" />
              )}
            />

            <TextField
              size="small"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              label="Amount"
              type="number"
            />
            <TextField
              size="small"
              value={commission}
              onChange={(e) => setCommission(e.target.value)}
              label="Commission"
              type="number"
            />

            <TextField
              size="small"
              value={totalAmount}
              onChange={(e) => setAmount(e.target.value)}
              label="Total Amount"
              type="number"
            />
            <Autocomplete
              size="small"
              sx={{ width: "200px" }}
              value={selectedFund}
              onChange={handleFund}
              options={fundsData.map((fund) => fund.value)}
              getOptionLabel={(option) =>
                fundsData.find((fund) => fund.value === option)?.showvalue || ""
              }
              renderInput={(params) => (
                <TextField {...params} label="Select Fund" variant="outlined" />
              )}
            />

            <TextField
              size="small"
              value={_password}
              onChange={(e) => setPassword(e.target.value)}
              label="Password"
              type="password"
            />
            <TextField
              size="small"
              value={OperatorId}
              label={"OperatorId"}
              name={"OperatorId"}
              onChange={(e) => setOperatorId(e.target.value)}
            />

            <TextField
              size="small"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              label="Remarks"
              type="text"
            />

            <Button
              style={{ backgroundColor: "#034C91", color: "#fff" }}
              onClick={() => handleSubmit("Transfer", "credit")}
            >
              {" "}
              Submit{" "}
            </Button>
          </Box>
        </>
      )}
    </>
  );
};

export default ManageFundTransfer;
