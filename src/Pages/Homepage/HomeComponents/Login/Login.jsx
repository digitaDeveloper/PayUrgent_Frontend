import React, { useState } from "react";
import "./Login.css";
import Loader from "../../../../Components/Loader";
import { toast } from "react-toastify";
import {
  updateIsAuth,
  updateWallet,
} from "../../../../store/reducer/userReducer";
import { validateUser } from "../../../../service/loginService";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import api from "../../../../service/axios/api";
import OtpVerification from "../../../../Components/VerifyPin/OtpVerification";
import { persistor } from "../../../../main";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [openOtp, setOpenOtp] = useState(false);

  const history = useNavigate();
  const dispatch = useDispatch();

  const identifier = navigator.userAgent;
  const platform = "WEB";
  async function handleSubmit(otp) {
    debugger;
    try {
      setIsLoading(true);
      const response = await validateUser({ email, otp, platform, identifier });
      if (response.token) {
        localStorage.setItem("token", response.token);
        dispatch(updateWallet(response.wallet));
        dispatch(updateIsAuth(true));
        if (response.userType == "apiuser") {
          history("/apiuser");
        } else {
          history("/admin");
        }
      } else {
        alert("Invalid credentials !");
      }
    } catch (error) {
      console.error("Error during login:", error);
      toast.error(error.response?.data?.message || "Invalid credentials !");
    } finally {
      setIsLoading(false);
      setOpenOtp(false);
    }
  }

  async function generateLoginOtp() {
    debugger;
    try {
      if (!email || !password)
        return toast.error("Username and password is required.");
      const resp = await api.post("/users/generateLoginOtp", {
        email,
        password,
        platform,
        identifier,
      });
      if (resp.data.isOtpRequired) {
        toast.success(resp.data.message || "OTP send.");
        setOpenOtp(true);
      } else {
        if (resp.data.token) {
          localStorage.setItem("token", resp.data.token);
          dispatch(updateWallet(resp.data.wallet));
          if (resp.data.userType == "apiuser") {
            history("/apiuser");
          } else {
            history("/admin");
          }
        } else {
          alert("Invalid credentials !");
        }
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Invalid credentials !");
    }
  }

  return (
    <div className="login component">
      <div className="mx-w-1300">
        <div className="agent-login">
          <div className="top">
            <h1>AGENT LOGIN</h1>
            <p>
              Don't have any account yet? <span>Register now</span>
            </p>
          </div>
          <div className="inp-div">
            <div className="login-inp">
              <i className="fa-solid fa-user"></i>
              <input
                type="text"
                placeholder="login id / mobile"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="pass-inp">
              <i className="fa-solid fa-key"></i>
              <input
                type="password"
                placeholder="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <p>Forgot Passowrd</p>
            <button className="button" onClick={generateLoginOtp}>
              Login
            </button>
          </div>
          <div className="social-link">
            <div className="top-text">
              <p>JOIN US ON SOCIAL</p>
            </div>
            <div className="link">
              <a rel="noreferrer" target="_blank" href="">
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a href="">
                <i className="fa-brands fa-x-twitter"></i>
              </a>
              <a href="">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a href="">
                <i className="fa-brands fa-instagram"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="help-section">
          <h1 className="help-title">HOW TO GET HELP?</h1>
          <p className="help-text" style={{ color: "white" }}>
            Get instant support for all your queries
          </p>
          <div className="contact-info">
            <i className="fa-solid fa-phone contact-icon"></i>
            <p style={{ color: "white" }}>+91 8920356598</p>
          </div>
          <img
            src="https://ezeepay.app/2021/images/login.png"
            alt="Help"
            className="help-image"
          />
        </div>
      </div>
      {isLoading && <Loader />}
      {openOtp && (
        <OtpVerification
          length={6}
          onComplete={handleSubmit}
          setOpen={setOpenOtp}
        />
      )}
    </div>
  );
};

export default Login;
