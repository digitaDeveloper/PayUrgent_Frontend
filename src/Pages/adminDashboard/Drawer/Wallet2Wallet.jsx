import { TextField } from "@mui/material";
import React, { useState } from "react";
import api from "../../../service/axios/api";
import { toast } from "react-toastify";
import { Button } from "antd";
import { useDispatch } from "react-redux";
import { updateWallet } from "../../../store/reducer/userReducer";

const Wallet2Wallet = () => {
  const [mobileNumber, setMobileNumber] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState("");

  async function handleNumberChange(e) {
    const value = e.target.value.replace(/[^0-9]/g, "");
    if (value == "") {
      setName("");
    }
    setMobileNumber(value);
    if (value.length == 10) {
      try {
        setName("");
        const resp = await api.get(`/users/getusernamebynumber/${value}`);
        setName(resp.data.user.fullName);
      } catch (error) {
        toast.error("This mobile number is not register with us.");
      }
    }
  }

  async function handlewallet2wallet() {
    if (!amount) return toast.error("Please enter amount.");
    if (!mobileNumber) return toast.error("Please enter mobile number.");

    try {
      setIsLoading(true);
      const resp = await api.post("/settelment/wallet2wallet", {
        amount,
        mobileNumber,
      });
      setAmount("");
      setMobileNumber("");
      dispatch(updateWallet(resp.data.data.wallet))
      toast.success("Wallet transfer successfull.");
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      setIsLoading(false);
    }
  }

  const handleKeyDown = (e) => {
    // Prevent entry of non-numeric characters like letters, symbols, and minus signs
    const invalidChars = ["-", "+", "e", "E", ",", " "];
    if (invalidChars.includes(e.key)) {
      e.preventDefault();
    }
  };

  return (
    <div>
      <TextField
        placeholder="Enter user mobile number."
        label="User Mobile Number"
        value={mobileNumber}
        size="small"
        fullWidth
        onChange={handleNumberChange}
        inputProps={{
          inputMode: "numeric",
          pattern: "[0-9]*",
          maxLength: 10,
        }}
        onKeyDown={handleKeyDown}
      />
      <div>{name}</div>
      <TextField
        placeholder="Enter Amount"
        value={amount}
        label="Amount"
        className="mt-3"
        size="small"
        fullWidth
        onChange={(e) => setAmount(e.target.value)}
        inputProps={{
          inputMode: "numeric",
          pattern: "/[^0-9]/g",
        }}
        onKeyDown={handleKeyDown}
      />
      <div className="col-md-3 mt-3">
        <Button type="primary" size="large" onClick={handlewallet2wallet}>
          Submit
        </Button>
      </div>
    </div>
  );
};

export default Wallet2Wallet;
