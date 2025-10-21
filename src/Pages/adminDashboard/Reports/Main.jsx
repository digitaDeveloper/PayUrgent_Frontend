import React from "react";
import { Tabs } from "antd";
import "./style.css";
import Statement from "./Statement";
import RechargeReport from "./RechargeReport";
import AepsReport from "./AepsReport";
import UpiReport from "./UpiReport";
import Money from "./Money";
import BuisnessReport from "./BuisnessReport";
import UserSettelment from "./UserSettelment";
import MposReport from "./MposReport";
const onChange = (key) => {
  console.log(key);
};
const Main = () => (
  <Tabs
    onChange={onChange}
    type="card"
    items={[
      { name: "Statement", page: <Statement /> },
      { name: "Recharge Report", page: <RechargeReport /> },
      { name: "Aeps Report", page: <AepsReport /> },
      { name: "UPI Report", page: <UpiReport /> },
      { name: "Money Transfer Report", page: <Money /> },
      { name: "Settelment", page: <UserSettelment /> },
      { name: "Buisness Report", page: <BuisnessReport /> },
      { name: "Mpos/Matm Report", page: <MposReport /> },


    ].map((tab, i) => {
      const id = String(i + 1);
      return {
        label: tab.name,
        key: id,
        children: tab.page,
      };
    })}
  />
);
export default Main;
