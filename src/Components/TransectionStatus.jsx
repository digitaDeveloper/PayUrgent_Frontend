import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import success from "../assets/images/success.gif";
import error from "../assets/images/error.gif";
import pending from "../assets/images/pending.gif";

const animations = {
  success: success,
  failed: error,
  pending: pending,
};

const TransactionStatus = ({ status, details, show, onClose }) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ type: "tween", stiffness: 80, damping: 15 }}
          className="bottom-0 start-0 end-0  text-white shadow-lg rounded-top p-5 z-index-50 border-top d-flex flex-column align-items-center text-center"
        >
          <div className="d-flex justify-content-center align-items-center w-100 mb-3">
            <h2 className="fs-4 fw-bold text-uppercase text-center">Transaction {details.status}</h2>
           
          </div>
          <motion.img 
            src={animations[details.status]} 
            alt={status} 
            className="img-fluid mb-3 border border-white rounded-circle shadow"
            animate={{ scale: [0.9, 1.1, 1] }}
            transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
          />
          <p className="fs-5 fw-semibold mb-2">{details.message ? details.message : "Your settelment is " + details.status + "."}</p>
          <div className="w-100 bg-light p-3 rounded shadow-sm text-start text-dark" style={{display: "flex",flexDirection: "column", alignItems: "center"}}>
            <p className="mb-1 fw-semibold">Transaction ID: <span className="fw-normal">{details.transactionID}</span></p>
            <p className="mb-1 fw-semibold">Name: <span className="fw-normal">{details.name}</span></p>

            <p className="mb-1 fw-semibold">Bank Name: <span className="fw-normal">{details.bankName}</span></p>
            <p className="mb-1 fw-semibold">Account Number: <span className="fw-normal">{details.accountNumber}</span></p>
            <p className="mb-1 fw-semibold">IFSC: <span className="fw-normal">{details.ifsc}</span></p>
            <p className="mb-1 fw-semibold">Mode: <span className="fw-normal">{details.mode}</span></p>

          </div>
        
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TransactionStatus;