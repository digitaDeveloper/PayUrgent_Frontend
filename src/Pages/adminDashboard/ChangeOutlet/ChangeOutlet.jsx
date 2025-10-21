import React, { useState } from "react";
import "./ChnageOutlet.css";
import { TextField, Button, Grid } from "@mui/material";
import { Flex, Input, Typography } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import api from "../../../service/axios/api";
import { toast } from "react-toastify";
import Loader from "../../../Components/Loader";
const { Title } = Typography;
const ChangeOutlet = ({ setOpen }) => {
  const [data, setData] = useState({
    existingMobileNumber: "",
    newMobileNumber: "",
    OtpExistingMobileNumber: "",
    OtpnewMobileNumber: "",
  });
  const [isOtpSend, setIsOpenSend] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleGenerateOtp = async () => {
    if (!data.existingMobileNumber)
      return toast.error("Please enter existing mobile number.");
    if (!data.newMobileNumber)
      return toast.error("Please enter new mobile number.");
    setIsLoading(true);

    try {
      const res = await api.post("/apes/instant-initiatemobile", {
        ...data,
      });
      setIsOpenSend(true);
      toast.success(`${res.data.response.status}`);
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      setIsLoading(false);
    }
  };

  async function handleSubmit() {
    if (data.OtpExistingMobileNumber.length < 6)
      return toast.error("Please enter existing mobile number otp.");
    if (data.OtpnewMobileNumber.length < 6)
      return toast.error("Please enter new mobile number otp.");

    try {
      const res = await api.post(`/apes/instant-validatemobile`, { ...data });
      toast.success(`Outlet number changed successfully.`)
      setOpen(false)
    } catch (error) {
      toast.error(error.response.data.message);
    }
  }

  return (
    <div className="change-overlay">
      <div className="change-popup">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2>Change Outlet</h2>
          <CloseCircleOutlined onClick={(prev) => setOpen(!prev)} />
        </div>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              size="small"
              label="Existing Mobile Number"
              variant="outlined"
              name="existingMobileNumber"
              value={data.existingMobileNumber}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              size="small"
              label="New Mobile Number"
              placeholder="New Mobile Number (Linked with aadhar)"
              variant="outlined"
              name="newMobileNumber"
              value={data.newMobileNumber}
              onChange={handleChange}
            />
          </Grid>
          {isOtpSend && (
            <>
              <Grid item xs={12}>
                <span>OTP for Existing Mobile</span>
                <Input.OTP
                  length={6}
                  onChange={(text) =>
                    handleChange({
                      target: { name: "OtpExistingMobileNumber", value: text },
                    })
                  }
                />
              </Grid>
              <Grid item xs={12}>
                <span>OTP for New Mobile</span>
                <Input.OTP
                  length={6}
                  onChange={(text) =>
                    handleChange({
                      target: { name: "OtpnewMobileNumber", value: text },
                    })
                  }
                />
              </Grid>
            </>
          )}
          <Grid item xs={12} style={{ textAlign: "center" }}>
            {isOtpSend ? (
              <Button
                variant="contained"
                color="primary"
                onClick={handleSubmit}
              >
                Submit
              </Button>
            ) : (
              <Button
                variant="contained"
                color="primary"
                onClick={handleGenerateOtp}
              >
                Generate Otp
              </Button>
            )}
          </Grid>
        </Grid>
      </div>
      {isLoading && <Loader />}
    </div>
  );
};

export default ChangeOutlet;
