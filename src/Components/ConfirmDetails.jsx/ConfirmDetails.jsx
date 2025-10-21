import React from "react";
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Container,
  Row,
  Col
} from "reactstrap";

const ConfirmDetails = ({ open, toggle, onConfirm, details,title="Confirm Recharge" }) => {
  return (
    <div>
      <Modal isOpen={open} toggle={toggle} size="md" centered>
        <ModalHeader toggle={toggle} style={{fontWeight: 'normal'}}>{title}</ModalHeader>
        <ModalBody style={{minHeight: '200px'}}>
          <Container>
            {Object.entries(details).map(([key, value]) => (
              <Row className="mb-2" key={key}>
                <Col md={6}>{key.charAt(0).toUpperCase() + key.slice(1)}:</Col>
                <Col md={6}>{value}</Col>
              </Row>
            ))}
          </Container>
        </ModalBody>
        <ModalFooter style={{display:"flex",justifyContent: 'center'}}>
          <Button color="primary" onClick={onConfirm}>
            Make Payment
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default ConfirmDetails;
