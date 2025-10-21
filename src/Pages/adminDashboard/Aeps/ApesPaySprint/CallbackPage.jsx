import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { Box, Typography, CircularProgress, Alert } from "@mui/material";
import { motion } from "framer-motion";
import { apiUrl } from "../../../../utils/constant";

const CallbackHandler = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [message, setMessage] = useState("");
const naviagate = useNavigate()
  useEffect(() => {
    const data = searchParams.get("data");
    
    if (data) {
      axios
        .post(apiUrl + "/apes/paysprint/ui-callback?data=" + data)
        .then((res) => {
          setStatus("success");
          setMessage("Transaction processed successfully! . We will Redirect you in 5 seconds.");
          setTimeout(() => {
            window.close(); // Attempt to close the tab
          }, 5000);
        })
        .catch((err) => {
          setStatus("error");
          setMessage("Failed to process transaction.");
        });
    } else {
      setStatus("error");
      setMessage("Missing data in URL.");
    }
  }, [searchParams]);

  const renderContent = () => {
    if (status === "loading") {
      return (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <CircularProgress />
          <Typography mt={2}>Processing transaction...</Typography>
        </motion.div>
      );
    }

    return (
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Alert severity={status === "success" ? "success" : "error"} variant="filled">
          {message}
        </Alert>
      </motion.div>
    );
  };

  return (
    <Box
      height="100vh"
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      bgcolor="#f5f7fa"
      p={3}
    >
      {renderContent()}
    </Box>
  );
};

export default CallbackHandler;
