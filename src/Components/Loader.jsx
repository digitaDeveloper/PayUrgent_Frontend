import { LoadingOutlined } from "@ant-design/icons";
import zIndex from "@mui/material/styles/zIndex";
import { Spin } from "antd";
import LottiePlayer from "./player";
import loader from "../assets/images/json/loader.json"

const Loader = () => {
  return (
    <div class="overlay">
      <div class="overlay__inner">
        <div class="overlay__content">
          <div style={{width: "250px" , height: "250px"}}>
          <LottiePlayer src={loader} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loader;
