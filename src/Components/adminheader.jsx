import React, { useEffect, useState } from "react";
import {
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { Menu } from "antd";
import { WalletOutlined } from "@ant-design/icons";
import LoadWallet from "../Pages/adminDashboard/Drawer/LoadWallet";
import { useDispatch, useSelector } from "react-redux";
import FundRequest from "../Pages/adminDashboard/Drawer/FundRequest";
import SettelmentRequest from "../Pages/adminDashboard/Drawer/Settelment";
import "./appHeader.css";
import Logo from "../assets/logo.png";
import api from "../service/axios/api";
import { toast } from "react-toastify";
import { updateWallet, userLogout } from "../store/reducer/userReducer";
import ChangePassword from "../Pages/adminDashboard/Drawer/ChangePassword";
import { jwtDecode } from "jwt-decode";
import { appName } from "../utils/constant";
import loginPay from "../assets/loginPay.jpeg";
import DhankoliLogo from "../assets/dhankoli.png";
import PayUrgentLogo from '../assets/logo.png'

const AppHeader = ({ services, toggleCollapsed }) => {
  const history = useNavigate();
  const [current, setCurrent] = useState("profile");
  const [open, setOpen] = useState(false);
  const [openFund, setOpenFund] = useState(false);
  const [openSettelment, setOpenSettelment] = useState(false);
  const dispatch = useDispatch();
  const walletBalance = useSelector((state) => state.user.wallet);
  const [openChangePassword, setOpenChangePassword] = useState(false);
  const { userType } = jwtDecode(localStorage.getItem("token"));
  const logoToUse =
    appName === "Digital India Pay"
      ? Logo
      : appName === "Pay Urgent"
      ? PayUrgentLogo
      : loginPay;
  const getWallet = async () => {
    try {
      const wallet = await api.get("/users/walletbalance");
      dispatch(updateWallet(wallet.data));
    } catch (error) {}
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      getWallet();
    }, 1000);

    return () => clearInterval(intervalId); // Cleanup on unmount
  }, []);

  const clearAllCookies = () => {
    const cookies = document.cookie.split(";");

    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i];
      const eqPos = cookie.indexOf("=");
      const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
      document.cookie =
        name + "=;expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    }
  };

  const onClick = async (e) => {
    setCurrent(e.key);
    if (e.key === "Logout") {
      if ("caches" in window) {
        const cacheNames = await caches.keys();
        for (const cacheName of cacheNames) {
          const cache = await caches.open(cacheName);
          await cache.delete("/token");
        }
      }
      clearAllCookies();
      localStorage.clear();

      dispatch(userLogout());
      history("/login");
    } else if (e.key === "Update Profile") {
      history("/admin/updateprofile");
    } else if (e.key === "User List") {
      history("/admin/userlist");
    }
  };

  const showDrawer = () => setOpen(true);
  const onClose = () => setOpen(false);

  const showFundDrawer = () => setOpenFund(true);
  const onFundClose = () => setOpenFund(false);

  const showSettelmentDrawer = () => setOpenSettelment(true);
  const onSettelmentClose = () => setOpenSettelment(false);

  const onOpenPass = () => setOpenChangePassword(true);
  const onClosePass = () => setOpenChangePassword(false);

  const items = [
    {
      label: `₹ ${walletBalance}`,
      key: "WALLET",
      style: {
        width: "130px",
      },
      children: [
        {
          key: "Due payment",
          style: {
            display: "flex",
            justifyContent: "Space-between",
            width: "100%",
          },
          label: renderBalanceOption("Due payment", 0),
        },
        { key: "Hold amount", label: renderBalanceOption("Hold Amount", 0) },
        {
          key: "MAB (monthly avg bal)",
          label: renderBalanceOption("MAB (monthly avg bal)", 0),
        },
        { key: "Cash", label: renderBalanceOption("Cash", 0) },
        {
          key: "CREDIT DUE",
          label: renderBalanceOption("CREDIT / CREDIT CLEAR", 0),
        },
        {
          key: "Settlement amount limit",
          label: (
            <div
              className="option"
              onClick={showSettelmentDrawer}
              style={menuOptionStyle}
            >
              Settlement Payout
            </div>
          ),
        },
        {
          key: "Fund-Request",
          label: (
            <div
              className="option"
              onClick={showFundDrawer}
              style={menuOptionStyle}
            >
              Fund Request
            </div>
          ),
        },
        {
          key: "Add Wallet",
          label: (
            <div
              className="option"
              onClick={showDrawer}
              style={menuOptionStyle}
            >
              Add Wallet
            </div>
          ),
        },
      ],
    },
  ];

  const items1 = [
    {
      label: <i className="fa-solid fa-power-off"></i>,
      key: "profile",
      children: [
        ...(userType === "distributor"
          ? [{ key: "User List", label: "User List", icon: <UserOutlined /> }]
          : []),
        {
          key: "Update Profile",
          label: "Update Profile",
          icon: <UserOutlined />,
        },
        {
          key: "Change Password",
          label: (
            <div
              className="option"
              onClick={onOpenPass}
              style={menuOptionStyle}
            >
              Change Password
            </div>
          ),
          icon: <SettingOutlined />,
        },
        { key: "Logout", label: "Logout", icon: <LogoutOutlined /> },
      ],
    },
  ];

  return (
    <>
      <div className="header">
        <div className="left">
          <div className="logo-div">
            <img src={logoToUse} alt="Logo" />
          </div>
          <div className="design">
            <div className="icons" onClick={toggleCollapsed}>
              <i className="fa-solid fa-bars"></i>
            </div>
          </div>
        </div>
        <div className="w-full right">
          <div className="top-color"></div>
          <div className="bottom-content">
            <div className="header-news">
              <p className="header-text"></p>
            </div>
            <div className="balance">
              <Menu
                onClick={onClick}
                selectedKeys={null}
                mode="horizontal"
                items={items}
              />
            </div>
            <div className="username" style={{ width: "30%" }}>
              {appName}
            </div>
            <div className="icons">
              <Menu
                onClick={onClick}
                selectedKeys={null}
                mode="horizontal"
                items={items1}
              />
            </div>
          </div>
        </div>
      </div>

      {open && services && (
        <LoadWallet
          open={open}
          onClose={onClose}
          service={services["Payment Gateway"]}
        />
      )}
      {openFund && <FundRequest open={openFund} onClose={onFundClose} />}
      {openChangePassword && (
        <ChangePassword open={openChangePassword} onClose={onClosePass} />
      )}

      {openSettelment && services["Settlement"]?.status && (
        <SettelmentRequest open={openSettelment} onClose={onSettelmentClose} />
      )}
    </>
  );

  function renderBalanceOption(label, value) {
    return (
      <div
        className="option"
        style={{ display: "flex", justifyContent: "space-between" }}
      >
        <span>{label}</span>
        <span>{value}</span>
      </div>
    );
  }
};

const menuOptionStyle = { width: "100%", fontSize: "0.8rem" };

export default AppHeader;
