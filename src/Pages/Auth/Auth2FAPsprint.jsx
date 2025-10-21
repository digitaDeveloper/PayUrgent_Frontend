import React, { useState } from "react";
import "./AadhaarAuthPopup.css"; // Import the CSS file for styling
import { LockFilled } from "@ant-design/icons";
import lock from "../../assets/images/lock.gif";
import { ArrowLeftSharp, Fingerprint } from "@mui/icons-material";
import { checkDeviceConnection, handleCapture } from "../../utils/mfs100";
import ResponsePopup from "../../Components/Popups/ResponcePopup";
import { Button, Popover } from "antd";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MFS from "../../assets/images/client/MFS.png";
import morph from "../../assets/images/client/morph.png";
import secu from "../../assets/images/client/secu.png";
import { Radio } from "antd";
import { toast } from "react-toastify";
import scan from "../../assets/images/scan.gif";
import detect from "../../assets/images/detect.gif";
import { TextField } from "@mui/material";

detect

const Auth2FAPsprint = ({ handleLoginOutlet }) => {
  const [initLogin, setInitLogin] = useState(false);
  const [deviceStatus, setDeviceStatus] = useState("");
  const [captureStatus, setCaptureStatus] = useState("");
  const [adhaarnumber, setAdhaarNumber] = useState("");
  const [mobilenumber, setMobileNumber] = useState("");
  const [SelectedDevice, setSelectedDevice] = useState(null);
  const [popupConfig, setPopupConfig] = useState({
    status: false,
    title: "",
    message: "",
    type: "",
  });

  async function checkDeviceStatus(deviceName) {
    setCaptureStatus("Detecting Device");
    const status = await checkDeviceConnection();
    if (status) {
      toast.success("Device Detected");
    } else {
      toast.error("unable to detect device.");
    }
    setCaptureStatus(status ? "Device Detected" : "Unable to detect device.");
    setTimeout(()=>{
      setCaptureStatus("")
    },3000)
  }

  const handleFingerprintCapture = async () => {
    try {
      setCaptureStatus(`SCAN FINGER`);
      const fingerData = await handleCapture(SelectedDevice);
     
      toast.success("Finger captured successfully.");
      setCaptureStatus(`SCAN CAPTURED`);
      await handleLoginOutlet(fingerData);

    } catch (error) {
      setCaptureStatus(error.message);
      toast.error("Login failed.")
    } finally {
      setTimeout(() => {
        setCaptureStatus(``);
        setDeviceStatus("");
      }, 2000);
    }
  };

  const deviceInfo = [
    {
      name: "Mantra L1",
      img: MFS,
    },
    {
      name: "Morpho L1",
      img: morph,
    },
    {
      name: "Arctek L1",
      img: secu,
    },
  ];

  const content = (
    <div className="d-flex gap-2">
      <Radio.Group
        onChange={async (e) => {
          setSelectedDevice(e.target.value);
          await checkDeviceStatus();
        }}
        value={SelectedDevice}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 50,
          flexDirection: "column",
          height: "100%",
        }}
      >
        {deviceInfo.map((device) => {
          return (
            <Radio value={device.name}>
              <img src={device.img} height="50" width="50" />
              <span className="font-w-4 fz-10">{device.name}</span>
            </Radio>
          );
        })}
      </Radio.Group>
    </div>
  );

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <div
          className="popup-header"
          style={{ marginBottom: initLogin ? "-15px" : "" }}
        >
          {initLogin && (
            <div onClick={() => setInitLogin(false)}>
              <ArrowBackIcon />{" "}
            </div>
          )}
        </div>

        {!initLogin ? (
          <>
            <div className="flex justify-content-center">
              <img src={lock} />
              <div
                className="popup-heading"
                style={{
                  fontSize: "1.2rem",
                  fontWeight: "bold",
                  marginBottom: 10,
                }}
              >
                AADHAAR Based Authentication
              </div>
            </div>

            <p>
              As per regulatory guidelines, this is mandatory for Aadhaar
              related services, confirm your identity daily for once.
            </p>
            <p>नियामक दिशानिर्देशों के अनुसार आपकी पहचान एक बार करनी होगी।</p>
            <div className="benefits">
              <div className="benefit">
                <span className="dot green-dot"></span>
                <p>Increased Security</p>
              </div>
              <div className="benefit">
                <span className="dot yellow-dot"></span>
                <p>Secured Transactions</p>
              </div>
              <div className="benefit">
                <span className="dot red-dot"></span>
                <p>Reduced Fraud Cases</p>
              </div>
            </div>
            <button
              className="proceed-button"
              onClick={() => setInitLogin(true)}
            >
              Proceed
            </button>
          </>
        ) : (
          <>
            <div
              className="d-flex justify-content-center align-items-center"
              style={{ height: "85%", width: "100%" }}
            >
              <div>
                
                <div className="d-flex flex-column justify-content-center align-items-center gap-3">
                  {
                captureStatus == "SCAN FINGER" ?
                <img src={scan} height="130" /> :
                captureStatus == "Detecting Device" ? 
              <img src={detect} height="130" />
                :

                <Fingerprint style={{ fontSize: 130 }} />
              }
              
              <div>
              {captureStatus}
              </div>
              <TextField
                    label="Aadhar number"
                    value={adhaarnumber}
                    sx={{ width: 303 }}
                    onChange={(e) => {
                      const value = e.target.value;
                      // Only allow numeric input and restrict to 12 digits
                      if (/^\d{0,12}$/.test(value)) {
                        setAdhaarNumber(value);
                      }
                    }}
                    size="small"
                    placeholder="Enter aadhar number"
                  />

                  <TextField
                    label="Mobile Number"
                    value={mobilenumber}
                    sx={{ width: 303 }}
                    onChange={(e) => {
                      const value = e.target.value;
                      
                      if (/^\d{0,10}$/.test(value)) {
                        setMobileNumber(value);
                      }
                    }}
                    size="small"
                    placeholder="Enter mobile number"
                  />
                  <Button
                    style={{ width: "100%" }}
                    type="primary"
                    onClick={handleFingerprintCapture}
                    disabled={captureStatus == "Device Detected" ? false : true}
                  >
                    Capture to login
                  </Button>
                </div>
                <div className="mt-3">
                  <p>Recommended Fingerprint Strength is 40%</p>
                </div>
              </div>
            </div>

           

            <div className="d-flex justify-content-between align-items-center">
              <Popover
                placement="left"
                content={content}
                title="Select Device"
                trigger="click"
              >
                <div className="d-flex align-items-center jus">
                  <div className="d-flex align-items-center">
                    <img
                      src={
                        SelectedDevice
                          ? deviceInfo.filter(
                              (d) => d.name == SelectedDevice
                            )[0].img
                          : ""
                      }
                      alt=""
                      height={50}
                    />
                    <div>
                      <div>{!SelectedDevice ? "" : SelectedDevice}</div>
                      <div
                        className="text-primary  bi-cursor"
                        style={{ fontSize: "10px" }}
                      >
                        {!SelectedDevice ? "Select Device " : "Change Device"}
                      </div>
                    </div>
                  </div>
                </div>
              </Popover>
              <div>{deviceStatus}</div>
            </div>
          </>
        )}
      </div>
      {popupConfig.status && (
        <ResponsePopup
          type={popupConfig.type}
          title={popupConfig.title}
          message={popupConfig.message}
          isOpen={popupConfig.status}
          toggle={(prev) => setPopupConfig({ ...prev, status: false })}
        />
      )}
    </div>
  );
};

export default Auth2FAPsprint;
