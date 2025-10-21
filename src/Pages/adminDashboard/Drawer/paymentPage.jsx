import { Checkbox, TextField } from "@mui/material";
import { Drawer, Radio } from "antd";
import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import api from "../../../service/axios/api";
import { apiUrl, appName } from "../../../utils/constant";
import { updateWallet } from "../../../store/reducer/userReducer";
import Loader from "../../../Components/Loader";
import upi from "../../../assets/images/upi-icon.png";
import rupay from "../../../assets/images/RuPay.svg.png";

import {
  CloseCircleOutlined,
  GatewayOutlined,
  WalletOutlined,
} from "@ant-design/icons";
import Autocomplete from "@mui/material/Autocomplete";
import "./payment.css";
import { Button } from "@mui/material";
import { AccountBalanceWallet, CreditCard } from "@mui/icons-material";
import { FaRupeeSign } from "react-icons/fa";
const PaymentPage = ({
  open,
  onClose,
  paymentAmount,
  opimg,
  number,
  onConfirm,
}) => {
  const [childrenDrawer, setChildrenDrawer] = useState(false);
  const [amount, setAmount] = useState("");
  const [upiRes, setUpi] = useState(null);
  const [loading, setLoading] = useState(false);
  const pollingRef = useRef(null);
  const dispatch = useDispatch();
  const walletBalance = useSelector((state) => state.user.wallet);

  const startPolling = async (data) => {
    pollingRef.current = setInterval(async () => {
      try {
        const response = await api.post(`${apiUrl}/payment/checkStatus`, data);

        if (response.data.data.status === "success") {
          clearInterval(pollingRef.current);
          onChildrenDrawerClose();
          updateWalletBalance(response.data.data);
          setAmount("");
        }
      } catch (error) {
        clearInterval(pollingRef.current);
        toast.warning("Transaction is pending.");
      }
    }, 2000);
  };

  const updateWalletBalance = async (data) => {
    try {
      setLoading(true);
      const resp = await api.post(`${apiUrl}/payment/updateUserWalletBalance`, {
        amount,
        ...data,
      });
      toast.success("Wallet balance added successfully.");
      dispatch(updateWallet(resp.data.wallet));
    } catch (error) {
      toast.error("Failed to update wallet balance.");
    } finally {
      setLoading(false);
    }
  };

  const createOrder = async (opCode, fundCode) => {
    if (!amount) return toast.error("Please enter an amount.");
    try {
      setLoading(true);
      const order = await api.post(`${apiUrl}/payment/create-order`, {
        amount,
        opCode,
        fundCode,
      });
      setUpi(order.data.data);
      showChildrenDrawer();
      startPolling({ id: order.data.data.id, date: order.data.data.date });
    } catch (error) {
      toast.error("Failed to create order.");
    } finally {
      setLoading(false);
    }
  };

  const onChildrenDrawerClose = () => {
    setChildrenDrawer(false);
    if (pollingRef.current) {
      clearInterval(pollingRef.current);
    }
  };

  const showChildrenDrawer = () => {
    setChildrenDrawer(true);
  };

  return (
    <Drawer
      title="Payment"
      width={500}
      closable={false}
      onClose={onClose}
      open={open}
      closeIcon={<CloseCircleOutlined />}
    >
      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <div
                className="heading"
                style={{ fontSize: "1.5rem", fontWeight: "bold" }}
              >
                {number}
              </div>
              <div
                style={{
                  boxShadow: "box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px",
                }}
              >
                <img src={opimg} alt="opretorimg" width={50} />
              </div>
            </div>
            <div
              className="walletsstatus"
              style={{
                boxShadow: "rgba(0, 0, 0, 0.16) 0px 1px 4px",
                padding: 5,
                width: "140px",
              }}
            >
              <p className="m-1">My wallet</p>
              <div className="d-flex gap-2 align-items-center">
                <div className="icon">
                  <AccountBalanceWallet color="warning" fontSize="large" />
                </div>
                <div className="bal" style={{ fontSize: "1rem" }}>
                  <FaRupeeSign style={{ marginBottom: 3 }} /> {walletBalance}
                </div>
              </div>
            </div>
          </div>
          <section className="mt-3">
            <div
              className="desc"
              style={{
                fontSize: "1.3rem",
                fontWeight: "600",
                fontFamily: "Poppins",
              }}
            >
              Select an option to pay{" "}
              <FaRupeeSign style={{ marginBottom: 3 }} />
              {paymentAmount}
            </div>
          </section>

          <div
            className="paymentoptions mt-3"
            style={{
              boxShadow: "rgba(0, 0, 0, 0.16) 0px 1px 4px",

              borderRadius: 16,
            }}
          >
            <div className="mt-3">
              <div
                class="ptm-pay-method ptm-w100-ib ptm-checkout-sc-5 ptm-nav-selectable"
                id="ptm-checkout-sc"
              >
                <div className="ptm-sc sc-wrap-test ">
                  <div className="ptm-radio-wrap  ptm-active-state">
                    <div
                      className="ptm-lbl d-flex justify-content-between"
                      for="sc-radio-5"
                    >
                      <div className="ptm-pay-method-cont ptm-pos-r">
                        <WalletOutlined className="ptm-pos-a ptm-icon-place ptm-sc-icon" />
                        <p className="ptm-paymode-name ptm-lightbold">
                          My Wallet
                        </p>
                        <p className="ptm-small-txt">{appName}</p>
                      </div>
                      <Checkbox className="p-3" defaultChecked />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="ptm-grid-wrap ptm-w100-ib pd-0 mt-3">
            <div className="ptm-grid-inner">
              <div className="ptm-other-paymode ptm-body-color ptm-semibold">
                More Payment Options
              </div>

              <div className="card-main-div">
                <div
                  className="ptm-pay-method ptm-w100-ib ptm-noborder ptm-nav-selectable"
                  id="checkout-card"
                >
                  <div className="ptm-radio-wrap ptm-pt11">
                    <label className="ptm-lbl ptm-centralized ptm-left0">
                      <input
                        type="radio"
                        name="verifyDEFAULT"
                        className="ptm-margin0"
                      />
                      <span className="ptm-checkmark"></span>
                      <div className="ptm-pay-method-cont">
                        <div>
                          <p className="ptm-paymode-name ptm-lightbold">
                            Generate QR Code
                          </p>
                          <div className="ptm-upi-paymodes-icwrap ptm-flex-row ptm-align-center ptm-justify-start">
                            <img src={upi} alt="upi" height={30} width={30} />
                          </div>
                        </div>
                      </div>
                    </label>

                    <CreditCard className="ptm-grid-icon ptm-pos-a" />

                    <span className="ptm-arrow-right ptm-arr-position ptm-pos-a"></span>
                  </div>
                  <p className="ptm-global-bottom-border"></p>

                  <div className="ptm-radio-wrap ptm-pt11">
                    <label className="ptm-lbl ptm-centralized ptm-left0">
                      <input
                        type="radio"
                        name="verifyDEFAULT"
                        className="ptm-margin0"
                      />
                      <span className="ptm-checkmark"></span>
                      <div className="ptm-pay-method-cont">
                        <div>
                          <p className="ptm-paymode-name ptm-lightbold">
                            Upi, Debit and Credit Cards
                          </p>
                          <div className="ptm-upi-paymodes-icwrap ptm-flex-row ptm-align-center ptm-justify-start">
                            <img
                              src={rupay}
                              alt="Rupay"
                              className="ptm-cc-rupay-icon"
                            />
                            <img src={upi} alt="upi" height={30} width={30} />

                            <span className="ptm-more-upi-apps-txt ptm-body-color">
                              & more
                            </span>
                          </div>
                        </div>
                      </div>
                    </label>

                    <CreditCard className="ptm-grid-icon ptm-pos-a" />

                    <span className="ptm-arrow-right ptm-arr-position ptm-pos-a"></span>
                  </div>
                  <p className="ptm-global-bottom-border"></p>
                </div>
              </div>
            </div>
          </div>

          <div className="btn " style={{ width: "100%" }}>
            <button
              style={{ width: "360px", fontSize: "1.3rem" }}
              className="button"
              onClick={onConfirm}
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 2 }}
            >
              PAY <FaRupeeSign style={{ marginBottom: 0 }} />
              {paymentAmount}
            </button>
          </div>
        </>
      )}
      {upiRes && (
        <Drawer
          title="Pay Amount"
          width={400}
          closable={false}
          onClose={onChildrenDrawerClose}
          open={childrenDrawer}
        >
          <iframe
            style={{ height: "100%" }}
            src={upiRes.data.payment_url}
            frameBorder="0"
          ></iframe>
        </Drawer>
      )}
    </Drawer>
  );
};

export default PaymentPage;
