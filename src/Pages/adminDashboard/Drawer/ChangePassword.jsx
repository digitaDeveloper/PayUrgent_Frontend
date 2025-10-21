import { TextField } from "@mui/material";
import React, { useState } from "react";
import api from "../../../service/axios/api";
import { toast } from "react-toastify";
import { Button, Drawer } from "antd";
import { useDispatch } from "react-redux";
import { updateWallet } from "../../../store/reducer/userReducer";

const ChangePassword = ({ open, onClose }) => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isConfirmError, setIsConfirmError] = useState(false);
  const dispatch = useDispatch();

  const handleNewPasswordChange = (e) => {
    setNewPassword(e.target.value);
    if (isConfirmError) setIsConfirmError(false);
  };

  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);
    if (isConfirmError) setIsConfirmError(false);
  };

  const handleChangePassword = async () => {
    if (newPassword !== confirmPassword) {
      setIsConfirmError(true);
      return;
    }

    setIsLoading(true);

    try {
      const response = await api.patch("/users/changepassword", {
        currentPassword,
        newPassword,
      });

      toast.success("Password changed successfully!");

      //dispatch(updateWallet(response.data));

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      onClose();
    } catch (error) {
      
      toast.error(error.response?.data?.message || "Failed to change password.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <Drawer
        title="Change Password"
        placement="right"
        onClose={onClose}
        open={open}
        width={400}
      >
        <TextField
          placeholder="Enter current password"
          value={currentPassword}
          label="Current Password"
          type="password"
          className="mt-3"
          size="small"
          fullWidth
          onChange={(e) => setCurrentPassword(e.target.value)}
        />

        <TextField
          placeholder="Enter New Password"
          value={newPassword}
          label="New Password"
          type="password"
          className="mt-3"
          size="small"
          fullWidth
          onChange={handleNewPasswordChange}
        />

        <TextField
          placeholder="Confirm New Password"
          value={confirmPassword}
          label="Confirm Password"
          type="password"
          className="mt-3"
          size="small"
          fullWidth
          error={isConfirmError}
          helperText={isConfirmError ? "New Password and Confirm Password do not match" : ""}
          onChange={handleConfirmPasswordChange}
        />

        <div className="mt-4">
          <Button
            type="primary"
            size="large"
            loading={isLoading}
            onClick={handleChangePassword}
          >
            Change Password
          </Button>
        </div>
      </Drawer>
    </div>
  );
};

export default ChangePassword;
