import React from "react";
import "./alertPopup.css";
import { Col, Container, Row } from "reactstrap";
import success from "../../assets/images/success.gif";
import error from "../../assets/images/error.gif";
import pending from "../../assets/images/pending.gif";
import { apiUrl } from "../../utils/constant";

const Popup = ({
  isOpen,
  onClose,
  status,
  txnid,
  operator,
  amount,
  message,
}) => {
  if (!isOpen) return null;
  
  const getStatusMessage = () => {
    switch (status) {
      case "Success":
        return "Recharge successfull!";
      case "Error":
        return "Recharge failed!.";
      case "Pending":
        return " Recharge request received.Your recharge request is being processed..., please wait for some time.";
      default:
        return "";
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case "Success":
        return success;
      case "Error":
        return error;
      case "Pending":
        return pending;
      default:
        return null;
    }
  };

  const getStatusClass = () => {
    switch (status) {
      case "Success":
        return "popup-success";
      case "Error":
        return "popup-error";
      case "Pending":
        return "popup-pending";
      default:
        return "";
    }
  };
  //let a = src={`http://3.110.208.51:3001/uploads/operatorimages/${option.operatorImage}`}
  return (
    <div className="popup-overlay">
      <div
        className={`popup-container
         ${getStatusClass()}`}
      >
        <div className="popup-header" style={{display: "block"}}>
          <div className="popup-title mb-5">
            <div className="container fluid">
              <Row style={{ alignItems: "center" }}>
                <Col
                  style={{ textAlign: "left", textTransform: "capitalize" }}
                  md={6}
                >
                  <h3> {status}</h3>
                </Col>
                <Col style={{ textAlign: "right" }} md={6}>
                  <img
                    height={status == "success" ? 90 : 50}
                    src={getStatusIcon()}
                    alt=""
                    srcset=""
                  />
                </Col>
              </Row>
            </div>
          </div>

          <div className="popup-title">
            <span style={{ fontSize: "19px", transition: "ease-in" }}>
              {message ? message : getStatusMessage()}
            </span>
          </div>
        </div>

        <>
          <div className="popup-details">
            <div className="detail-item">
              <span className="detail-key">Transaction ID:</span>
              <span className="detail-value">{txnid}</span>
            </div>
            <div className="detail-item">
              <span className="detail-key">Amount :</span>
              <span className="detail-value">{amount}</span>
            </div>
            <div className="detail-item d-flex ">
              <span className="detail-key">Operator:</span>
              <span className="detail-value">
                <img
                  src={`${apiUrl}/uploads/operatorimages/${operator.image}`}
                  width="40"
                  height="60"
                />
                {operator.id}
              </span>
            </div>
          </div>
        </>

        <div className="d-flex gap-2">
          <button className="popup-button" onClick={() => {}}>
            Recharge History
          </button>
          <button className="popup-button" onClick={() => {}}>
            Print Receipt
          </button>

          <button className="popup-button" onClick={onClose}>
            Recharge Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default Popup;
