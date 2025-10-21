import { TextField } from "@mui/material";
import { Button, Card, Drawer } from "antd";
import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import api from "../../../service/axios/api";
import { apiUrl, appName } from "../../../utils/constant";
import { updateWallet } from "../../../store/reducer/userReducer";
import Loader from "../../../Components/Loader";
import upi from "../../../assets/images/upi-icon.png";
import { CloseCircleOutlined } from "@ant-design/icons";
import Autocomplete from "@mui/material/Autocomplete";

const LoadWallet = ({ open, onClose, service }) => {
  const [childrenDrawer, setChildrenDrawer] = useState(false);
  const [amount, setAmount] = useState("");
  const [upiRes, setUpi] = useState(null);
  const [loading, setLoading] = useState(false);
  const pollingRef = useRef(null);
  const dispatch = useDispatch();
  const walletBalance = useSelector((state) => state.user.wallet);
  const banks = [
    {
      bankId: 109005,
      name: "STATE BANK OF INDIA",
      ifscGlobal: "SBIN0000001",
      ifscAlias: "SBIN",
      rtgsEnabled: 1,
      rtgsFailureRate: "0",
      neftEnabled: 1,
      neftFailureRate: "0",
      impsEnabled: 1,
      impsFailureRate: "3",
      upiEnabled: 0,
      upiFailureRate: "0",
      visaDirectCredit: "ACTIVE-INSTANT",
      visaDirectDebit: "ACTIVE-INSTANT",
      mastercardSendCredit: "ACTIVE-INSTANT",
      mastercardSendDebit: "INACTIVE",
      creditCardUpi: 0,
      creditCardImps: 0,
      creditCardNeft: 1,
    },
    {
      bankId: 64597,
      name: "IndusInd Bank",
      ifscGlobal: "INDB0000001",
      ifscAlias: "INDB",
      rtgsEnabled: 1,
      rtgsFailureRate: "0",
      neftEnabled: 1,
      neftFailureRate: "0",
      impsEnabled: 1,
      impsFailureRate: "13",
      upiEnabled: 0,
      upiFailureRate: "0",
      visaDirectCredit: "ACTIVE",
      visaDirectDebit: "ACTIVE",
      mastercardSendCredit: "ACTIVE-INSTANT",
      mastercardSendDebit: "ACTIVE-INSTANT",
      creditCardUpi: 0,
      creditCardImps: 1,
      creditCardNeft: 1,
    },
    {
      bankId: 11263,
      name: "HDFC Bank",
      ifscGlobal: "HDFC0999999",
      ifscAlias: "HDFC",
      rtgsEnabled: 1,
      rtgsFailureRate: "0",
      neftEnabled: 1,
      neftFailureRate: "0",
      impsEnabled: 1,
      impsFailureRate: "6",
      upiEnabled: 0,
      upiFailureRate: "0",
      visaDirectCredit: "ACTIVE",
      visaDirectDebit: "ACTIVE",
      mastercardSendCredit: "INACTIVE-WIP",
      mastercardSendDebit: "INACTIVE",
      creditCardUpi: 0,
      creditCardImps: 1,
      creditCardNeft: 1,
    },
    {
      bankId: 74984,
      name: "Punjab National Bank",
      ifscGlobal: "PUNB0244200",
      ifscAlias: "PUNB",
      rtgsEnabled: 1,
      rtgsFailureRate: "0",
      neftEnabled: 1,
      neftFailureRate: "0",
      impsEnabled: 1,
      impsFailureRate: "10",
      upiEnabled: 0,
      upiFailureRate: "0",
      visaDirectCredit: "ACTIVE",
      visaDirectDebit: "ACTIVE",
      mastercardSendCredit: "INACTIVE",
      mastercardSendDebit: "ACTIVE-INSTANT",
      creditCardUpi: 0,
      creditCardImps: 0,
      creditCardNeft: 1,
    },
    {
      bankId: 130878,
      name: "Axis Bank",
      ifscGlobal: "UTIB0000248",
      ifscAlias: "UTIB",
      rtgsEnabled: 1,
      rtgsFailureRate: "0",
      neftEnabled: 1,
      neftFailureRate: "0",
      impsEnabled: 1,
      impsFailureRate: "0",
      upiEnabled: 0,
      upiFailureRate: "0",
      visaDirectCredit: "ACTIVE",
      visaDirectDebit: "ACTIVE-INSTANT",
      mastercardSendCredit: "INACTIVE-WIP",
      mastercardSendDebit: "ACTIVE-INSTANT",
      creditCardUpi: 0,
      creditCardImps: 1,
      creditCardNeft: 1,
    },
    {
      bankId: 91606,
      name: "UNION BANK OF INDIA",
      ifscGlobal: "UBIN0550451",
      ifscAlias: "UBIN",
      rtgsEnabled: 1,
      rtgsFailureRate: "0",
      neftEnabled: 1,
      neftFailureRate: "0",
      impsEnabled: 1,
      impsFailureRate: "0",
      upiEnabled: 0,
      upiFailureRate: "0",
      visaDirectCredit: "ACTIVE",
      visaDirectDebit: "ACTIVE",
      mastercardSendCredit: "INACTIVE",
      mastercardSendDebit: "INACTIVE",
      creditCardUpi: 0,
      creditCardImps: 0,
      creditCardNeft: 1,
    },
    {
      bankId: 15910,
      name: "ICICI Bank",
      ifscGlobal: "ICIC0000011",
      ifscAlias: "ICIC",
      rtgsEnabled: 1,
      rtgsFailureRate: "0",
      neftEnabled: 1,
      neftFailureRate: "0",
      impsEnabled: 1,
      impsFailureRate: "7",
      upiEnabled: 0,
      upiFailureRate: "0",
      visaDirectCredit: "ACTIVE",
      visaDirectDebit: "ACTIVE-INSTANT",
      mastercardSendCredit: "INACTIVE-WIP",
      mastercardSendDebit: "ACTIVE-INSTANT",
      creditCardUpi: 0,
      creditCardImps: 0,
      creditCardNeft: 1,
    },
    {
      bankId: 1,
      name: "AIRTEL PAYMENTS BANK",
      ifscGlobal: "AIRP0000001",
      ifscAlias: "AIRP",
      rtgsEnabled: 1,
      rtgsFailureRate: "0",
      neftEnabled: 1,
      neftFailureRate: "0",
      impsEnabled: 1,
      impsFailureRate: "0",
      upiEnabled: 0,
      upiFailureRate: "0",
      visaDirectCredit: "INACTIVE",
      visaDirectDebit: "INACTIVE",
      mastercardSendCredit: "INACTIVE",
      mastercardSendDebit: "ACTIVE-INSTANT",
      creditCardUpi: 0,
      creditCardImps: 0,
      creditCardNeft: 1,
    },
    {
      bankId: 47267,
      name: "BANK OF INDIA",
      ifscGlobal: "BKID0000150",
      ifscAlias: "BKID",
      rtgsEnabled: 1,
      rtgsFailureRate: "0",
      neftEnabled: 1,
      neftFailureRate: "0",
      impsEnabled: 1,
      impsFailureRate: "0",
      upiEnabled: 0,
      upiFailureRate: "0",
      visaDirectCredit: "ACTIVE",
      visaDirectDebit: "INACTIVE",
      mastercardSendCredit: "ACTIVE-INSTANT",
      mastercardSendDebit: "INACTIVE",
      creditCardUpi: 0,
      creditCardImps: 0,
      creditCardNeft: 1,
    },
  ];
  const startPolling = async (data) => {
    pollingRef.current = setInterval(async () => {
      try {
        const response = await api.post(`${apiUrl}/payment/checkStatus`, data);

        if (response.data.data.status === "success") {
          clearInterval(pollingRef.current);
          onChildrenDrawerClose();
          //updateWalletBalance(response.data.data);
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
      setUpi(order.data.data.data.payment_url);
      showChildrenDrawer();
      //startPolling({ id: order.data.data.id, date: order.data.data.date });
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
      title="Add Money"
      width={600}
      closable={false}
      onClose={onClose}
      open={open}
      closeIcon={<CloseCircleOutlined />}
    >
      {loading ? (
        <Loader />
      ) : (
        <div>
          <Card
            title="Wallet Balance"
            bordered={true}
            style={{ boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px" }}
          >
            <div className="wallet-details mb-4">
              <h6 style={{ color: "#034C91" }}>{appName} Wallet</h6>
              <span style={{ fontSize: "1.7rem" }}>₹{walletBalance}</span>
              <div>
                <span className="text-muted">Available: ₹{walletBalance}</span>
                <span className="text-danger">Lien: ₹0</span>
              </div>
            </div>
          </Card>
          {service?.status &&
            service.categories?.map((cat) =>
              cat.operators?.map((op) =>
                op.name === "Upi Dynamic QR" ? (
                  <div key={op.id}>
                    <Card className="mt-3">
                      <div className="d-flex gap-3 align-items-center">
                        <img src={upi} alt="upi" height={55} />
                        <TextField
                          size="small"
                          label="Amount"
                          fullWidth
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                        />
                        <Button
                          style={{ backgroundColor: "#034C91", color: "#fff" }}
                          size="middle"
                          onClick={() => createOrder(op.id, cat.fund)}
                          loading={loading}
                        >
                          Pay
                        </Button>
                      </div>
                    </Card>
                  </div>
                ) : null
              )
            )}

          <div className="other-ways mt-4">
            <h6>Other ways to add Money</h6>
            <Button outline color="secondary" className="w-100">
              Bank Transfer (Zero Fee)
            </Button>
          </div>
        </div>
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
            src={upiRes}
            frameBorder="0"
          ></iframe>
        </Drawer>
      )}
    </Drawer>
  );
};

export default LoadWallet;
