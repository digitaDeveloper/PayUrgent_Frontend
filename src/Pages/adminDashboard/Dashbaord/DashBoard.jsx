import React from "react";
import { Layout } from "antd";
import TransactionsBarChart from "../../../Components/Charts/ChartOne";
import ChartTwo from "../../../Components/Charts/ChartTwo";
import UsersChart from "../../../Components/Charts/UsersChart";
import ChartThree from "../../../Components/Charts/ChartThree";
import ChartFour from "../../../Components/Charts/ChartFour";
import { jwtDecode } from "jwt-decode";
import { TopUsers } from "../../../Components/Charts/TopUsers";

const { Content } = Layout;

function Dashboard() {
  const decoded = jwtDecode(localStorage.getItem("token"))
  console.log(decoded)
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Content className="container-fluid">
        <div className="row">
          <div className={["retailer","apiuser"].includes(decoded.userType) ? `col-md-12` :`col-md-8`}>
            <TransactionsBarChart />
          </div>
          
          {!["retailer","apiuser"].includes(decoded.userType) && <>
          
      


          <div className="col-md-4">
            <UsersChart />
          </div>
          </>}
            <div className="col-md-12 mt-3">

              <TopUsers />
            </div>
        
        </div>
      </Content>
    </Layout>
  );
}

export default Dashboard;
