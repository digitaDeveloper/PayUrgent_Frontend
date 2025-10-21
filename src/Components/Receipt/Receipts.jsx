// Receipt.js
import React from "react";
import "./Receipt.css";
import { Button } from "antd";

const Receipt = ({
  isOpen,
  onClose,
  title,
  message,
  status = "error",
  details = [{ title: "Order Type", value: "Cash Withdrawal" }],
  ministatement=[],
}) => {
  if (!isOpen) return null; // Render nothing if the popup is not open
  const statusConfig = {
    success: {
      icon: "✔️",
      iconColor: "#2ecc71",
      title: "Payment Success!",
      message: "Your payment has been successfully done.",
    },
    error: {
      icon: "❌",
      iconColor: "#e74c3c",
      title: "Payment Failed!",
      message: "There was an issue with your payment.",
    },
    pending: {
      icon: "⏳",
      iconColor: "#f1c40f",
      title: "Payment Pending",
      message: "Your payment is being processed.",
    },
  };



  const currentStatus = statusConfig[status];
  return (
    <div className="overlay-receipt">
      <div className="receipt-popup">
        <div className="receipt-header">
          <div
            className="checkmark-icon"
            style={{ color: currentStatus.iconColor }}
          >
            {currentStatus.icon}
          </div>
          <h2>{title}</h2>
          <p>{message || currentStatus.message}</p>
        </div>
        <div className="receipt-details">
          {details &&
            details.map((info) => {
              return (
                <div className="detail-item">
                  <span className="bold-text">{info.title}</span>
                  <span>{info.value}</span>
                </div>
              );
            })}
        </div>

       {ministatement.length > 0 &&  <div className="receipt-ministatement">
          <h3>Mini Statement</h3>
          <table className="ministatement-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Transaction Type</th>
                <th>Amount</th>
                <th>Narration</th>
              </tr>
            </thead>
            <tbody>
              {ministatement.map((transaction, index) => (
                <tr key={index}>
                  <td>{transaction.date}</td>
                  <td>{transaction.txnType}</td>
                  <td>{transaction.amount}</td>
                  <td>{transaction.narration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>}
        <div className="receipt-footer d-flex justify-content-between mt-5">
          <Button type="primary" style={{ background: "#02294C" }}>
            Get PDF Receipt
          </Button>
          <Button style={{ width: "9rem" }} onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Receipt;
