import React, { useState, useEffect } from "react";
import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from "reactstrap";
import "./style.css";
import LottiePlayer from "../player";

import success from "../../assets/images/success.gif";
import error from "../../assets/images/error.gif";
const ResponsePopup = ({ type, message, title, isOpen, toggle }) => {
  
  return (
    <Modal isOpen={isOpen} toggle={toggle} centered>
      <ModalHeader toggle={toggle}>
        {type === "error" ? (
          <span className="text-danger">{title}!</span>
        ) : (
          <span className="text-success">{title}!</span>
        )}
      </ModalHeader>
      <ModalBody className="text-center">
        {type === "error" ? (
          <img height="150" width="150" src={error} />
        ) : (
          <img height="150" width="150" src={success} />
        )}
        <p className="mt-3">{message}</p>
      </ModalBody>
      <ModalFooter className="d-flex align-items-center justify-content-center">
        <Button
          color={type === "error" ? "danger" : "success"}
          onClick={toggle}
        >
          Ok
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default ResponsePopup;
