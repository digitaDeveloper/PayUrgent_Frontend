import React, { useState } from "react";
import axios from "axios";

const FingerprintCapture = ({ device, finUrl, type, callback }) => {
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const captureFinger = async () => {
    setLoading(true);
    setErrorMessage(null);

    const wadh =
      type === "transaction"
        ? ""
        : "E0jzJ/P8UopUHAieZn8CKqS4WPMi5ZSYXgfnlfkWjrc=";
    let XML = "";

    if (device === "Mantra") {
      XML =
        '<?xml version="1.0"?><PidOptions ver="1.0"> <Opts fCount="1" fType="2" iCount="0" pCount="0" format="0" pidVer="2.0" timeout="20000" posh="UNKNOWN" env="P" wadh="' +
        wadh +
        '"/> <CustOpts><Param name="mantrakey" value="" /></CustOpts> </PidOptions>';
    } else {
      XML =
        '<PidOptions ver="1.0"><Opts fCount="1" fType="2" iCount="" iType="" pCount="" pType="" format="0" pidVer="2.0" timeout="10000" otp="" wadh="' +
        wadh +
        '" posh=""/></PidOptions>';
    }

    const port = 11100;
    const deviceUrl = `http://127.0.0.1:${port}`;
    const url =
      device === "Mantra" ? `${deviceUrl}/rd/capture` : `${deviceUrl}/capture`;
    try {
      const response = await axios({
        method: "post",
        url: finUrl,
        data: XML,
        headers: {
          "Content-Type": "text/xml; charset=utf-8",
        },
        timeout: 20000, // 20 seconds timeout
      });
      const data = response.data;
      handleSuccess(data);
    } catch (error) {
      handleError();
    } finally {
      setLoading(false);
    }
  };

  const handleSuccess = (data) => {
    if (device === "Mantra") {
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(data, "text/xml");
      const errorInfo = xmlDoc.querySelector("Resp").getAttribute("errInfo");
      const errCode = xmlDoc.querySelector("Resp").getAttribute("errCode");

      if (errorInfo === "Success" || errCode === "0") {
        callback("1", data, type);
      } else {
        const msg = errorInfo || "Capture failed";
        callback("0", msg, type);
      }
    } else {
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(data, "text/xml");
      const errorInfo = xmlDoc.querySelector("Resp").getAttribute("errInfo");
      const errorCode = xmlDoc.querySelector("Resp").getAttribute("errCode");
      const mydata = xmlDoc.querySelector("PidData").innerHTML;
      const formattedData =
        '<?xml version="1.0"?><PidData>' + mydata + "</PidData>";

      if (errorCode === "0") {
        callback("1", formattedData, type);
      } else {
        const msg = errorInfo || "Capture failed";
        callback("0", msg, type);
      }
    }
  };

  const handleError = () => {
    setTimeout(() => {
      setErrorMessage("Capture failed");
    }, 20000);
  };

  return (
    <div>
      <button onClick={captureFinger} disabled={loading}>
        {loading ? "Capturing..." : "Capture Fingerprint"}
      </button>
      {errorMessage && <div className="error-message">{errorMessage}</div>}
    </div>
  );
};

export default FingerprintCapture;
