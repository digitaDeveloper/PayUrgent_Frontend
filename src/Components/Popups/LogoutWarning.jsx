
import { useNavigate } from "react-router-dom";
import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from "reactstrap";

const LogoutWarning = ({ isOpen }) => {
  
    const navigate = useNavigate();

    return (
      <Modal isOpen={isOpen} centered>
        <ModalHeader>
         <div>Session Timeout</div>
        </ModalHeader>
        <ModalBody className="text-center">
          <p>Your session is expired. Please login again.</p> 
        </ModalBody>
        <ModalFooter className="d-flex align-items-center justify-content-center">
          <Button
            color={"danger"}
            onClick={() => navigate("/login")}
          >
            Logout
          </Button>
        </ModalFooter>
      </Modal>
    );
};

export default LogoutWarning;
