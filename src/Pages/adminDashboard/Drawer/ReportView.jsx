import { TextField } from "@mui/material";
import { Button, Card, Drawer } from "antd";
import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import api from "../../../service/axios/api";
import { apiUrl } from "../../../utils/constant";
import { updateWallet } from "../../../store/reducer/userReducer";
import Loader from "../../../Components/Loader";
import upi from "../../../assets/images/upi-icon.png";
import { CloseCircleOutlined } from "@ant-design/icons";
import Autocomplete from '@mui/material/Autocomplete';
import { Col,Row, Container } from "reactstrap";

const ReportView = ({ open, onClose,data }) => {
  const [childrenDrawer, setChildrenDrawer] = useState(false);
  const [amount, setAmount] = useState("");
  const [upiRes, setUpi] = useState(null);
  const [loading, setLoading] = useState(false);
  const pollingRef = useRef(null);
  const dispatch = useDispatch();
  const walletBalance = useSelector((state) => state.user.wallet);
 


  return (
    <Drawer
      title={data.txnid || data.TraxId}
      width={400}
      closable={false}
      onClose={onClose}
      open={open}
      closeIcon={<CloseCircleOutlined />}
    >
      {loading ? (
        <Loader />
      ) : (
        <div className="d-flex justify-content-between ">
        {
            <Container>
            {Object.entries(data).map(([key, value]) => (
              <Row className="mb-2" key={key}>
                <Col md={6}>{key.charAt(0).toUpperCase() + key.slice(1)}:</Col>
                <Col md={6}>{value}</Col>
              </Row>
            ))}
          </Container>
        }
            
        </div>
      )}
    </Drawer>
  );
};

export default ReportView;
