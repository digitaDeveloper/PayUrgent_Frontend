import React, { useState } from "react";
import "../../Components/VerifyPin/VerifyPin.css";
import MFS from "../../assets/images/client/MFS.png";
import morph from "../../assets/images/client/morph.png";
import secu from "../../assets/images/client/secu.png";
import a from "../../assets/images/json/2.json";
import b from "../../assets/images/json/1.json";
import c from "../../assets/images/json/Finger.json";
import d from "../../assets/images/json/loader.json";
import a2zpay from "../../assets/a2zpay-logo.png";
import { Player } from "@lottiefiles/react-lottie-player";
import LottiePlayer from "../../Components/player";
import { checkDeviceConnection, handleCapture } from "../../utils/mfs100";
import { toast } from "react-toastify";
import { TextField } from "@mui/material";
const AuthMoney2FA = ({ type,handleSubmit }) => {
    const [initLogin, setInitLogin] = useState(false);
    const [adhaarnumber, setAdhaarNumber] = useState("");
    const [deviceStatus, setDeviceStatus] = useState("");
    const [captureStatus, setCaptureStatus] = useState("");
    const [SelectedDevice, setSelectedDevice] = useState(null);
    const [popupConfig, setPopupConfig] = useState({
        status: false,
        title: "",
        message: "",
        type: "",
    });
    const [active, setActive] = useState("");

    const deviceInfo = [
        {
            name: "Mantra L1",
            img: MFS,
            id: 1,
        },
        {
            name: "Morpho L1",
            img: morph,
            id: 2,
        },
        {
            name: "Arctek L1",
            img: secu,
            id: 3,
        },
    ];

    async function checkDeviceStatus(deviceName) {
        setDeviceStatus("Detecting Device");
        const status = await checkDeviceConnection();
        if (status) {
            toast.success("Device Connected");
        } else {
            toast.error("unable to detect device.");
        }
        setDeviceStatus(status ? "Device Connected" : "Device not connected.");
    }

    const handleFingerprintCapture = async () => {
        try {
            setCaptureStatus(`SCAN FINGER`);
            const fingerData = await handleCapture(SelectedDevice, false,type);

            toast.success("Finger captured successfully.");
            setCaptureStatus(`SCAN CAPTURED`);
            await handleSubmit({
                aadhaar_number : adhaarnumber,
                biometricData : fingerData
              });
        } catch (error) {
            setCaptureStatus(error.message);
            toast.error("Login failed.");
        } finally {

        }
    };

    return (
        <div className="backdrop" style={{ zIndex: 998 }}>
            <div className="mainAction">
                <div className="leftAction">
                    {captureStatus.includes("SCAN FINGER") ? (
                        <div>
                            <LottiePlayer src={c} />
                        </div>
                    ) : (
                        <>
                            <div className="flex justify-content-center">
                                <div
                                    className="popup-heading"
                                    style={{
                                        fontSize: "1.2rem",
                                        fontWeight: "bold",
                                        marginBottom: 10,
                                        textAlign: "center",
                                    }}
                                >
                                    AADHAAR Based Authentication
                                </div>
                            </div>
                            <p className="text-center">
                                As per regulatory guidelines, this is mandatory for Aadhaar
                                related services, confirm your identity daily for once.
                            </p>
                            <p className="text-center">
                                नियामक दिशानिर्देशों के अनुसार आपकी पहचान एक बार करनी होगी।
                            </p>
                            <div className="benefits text-center">
                                <div className="benefi t">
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
                            </div>{" "}
                            <div>
                                <div className="d-flex justify-content-center">
                                    <div className="" style={{ width: "38%" }}>
                                        <LottiePlayer src={a} />
                                    </div>
                                </div>
                            </div>{" "}
                        </>
                    )}
                </div>{" "}
                <div className="rightAction">
                    <h5 className="text-center text-bold">Choose Device</h5>

                    <div className="topbar">
                        {deviceInfo.map((device) => {
                            return (
                                <div
                                    className={active.id == device.id ? "active" : ""}
                                    onClick={() => {
                                        setActive(device);
                                        setSelectedDevice(device?.name);
                                    }}
                                >
                                    <img src={device.img} alt="" height="70" width="70" />
                                </div>
                            );
                        })}
                    </div>

                    <div className="bottombar d-flex flex-column">
                        {active && (
                            <>
                                <img src={active.img} height="80" width="80" />
                                <span
                                    className={`${deviceStatus.includes("Device Connected")
                                            ? "text-success"
                                            : "text-danger"
                                        } m-2`}
                                    style={{ fontSize: "1rem", fontWeight: "bold" }}
                                >
                                    {deviceStatus}
                                </span>
                            </>
                        )}
                        {deviceStatus.includes("Device Connected") ? (
                            <>
                                <TextField
                                    label={type == "paysprint2" ? "Aadhar number" : "OTP"}
                                    value={adhaarnumber}
                                    sx={{ width: 303 }}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        // Only allow numeric input and restrict to 12 digits
                                        if(type != "paysprint2"){
                                            if (/^\d{0,12}$/.test(value)) {
                                                setAdhaarNumber(value);
                                            }
                                        }
                                        
                                    }}
                                    size="small"
                                    placeholder="Enter aadhar number"
                                />

                                <button
                                    className="button"
                                    type="primary"
                                    variant="contained"
                                    size={"large"}
                                    onClick={handleFingerprintCapture}
                                >
                                    Capture to login
                                </button>
                            </>
                        ) : (
                            <button
                                className="button"
                                type="primary"
                                variant="contained"
                                size={"large"}
                                onClick={checkDeviceStatus}
                            >
                                Check Device
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthMoney2FA;
