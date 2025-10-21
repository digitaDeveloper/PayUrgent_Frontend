import React, { useState } from "react";
import { Menu, Layout } from "antd";
import Docs from "./Docs";
import apiData from "../../utils/apiDocs";

const { Content, Sider } = Layout;

const apiMapping = {
  1: apiData.Recharge.prepaid,
  2: apiData.Recharge.checkOperatorcircle,
  3: apiData.Recharge.getPlan,
  4: apiData.APES1.auth,
  5: apiData.APES1.cashWithdrawal,
  6: apiData.APES1.miniStatement,
  7: apiData.APES1.balanceEnquiry,
  8: apiData.APES2.auth,
  9: apiData.APES2.cashWithdrawal,
  10: apiData.APES2.miniStatement,
  11: apiData.APES2.balanceEnquiry,
  12: apiData.APES3.auth,
  13: apiData.APES3.cashWithdrawal,
  14: apiData.APES3.miniStatement,
  15: apiData.APES3.balanceEnquiry,
  16: apiData.Authentication.Login,
  17: apiData.Authentication.checkMobile,
  18: apiData.APES1.checkLogin,
  19: apiData.APES2.checkLogin,
  20: apiData.APES3.checkLogin,
  21: apiData.bankList.bankList,
  22: apiData.ServicesWithCategories.ServicesWithCategories,
  23: apiData.Operators.allOperators,
  24: apiData.Operators.OperatorsbyID,
  25: apiData.RiskManagement.Risk,
  26: apiData.Settelment.addAccount,
  27: apiData.Settelment.getUserBankAccountsByid,
  28: apiData.Settelment.createRequest,
  29: apiData.Settelment.wallettowallet,
  30: apiData.Settelment.validateNumber,
  31: apiData.Settelment.verifyName,
  32: apiData.Wallet.WalletBalance,
  33: apiData.DMT1.checkremmiter,
  34: apiData.DMT1.ekyc,
  35: apiData.DMT1.Register,
  36: apiData.DMT1.addBene,
  38: apiData.DMT1.deleteBene,
  39: apiData.DMT1.trxOtp,
  40: apiData.DMT1.Transaction,
  41: apiData.user.addUser,
  42: apiData.user.updateUser,
  43: apiData.user.getUserKyc,
  44: apiData.user.getUserKycDocFiles,
  45: apiData.user.uploadUserKycDocFiles,
  46: apiData.user.updateStatusUserKycDocFiles,
  47: apiData.user.AadharGenerateOTP,
  48: apiData.user.AadharValidateOTP,






  
 

};

const ApiDoc = () => {
  const [selectedApi, setSelectedApi] = useState(apiMapping["1"]);

  const handleMenuClick = ({ key }) => {
    setSelectedApi(apiMapping[key] || apiMapping["1"]);
  };

  return (
    <Layout style={{ minHeight: "83vh", backgroundColor: "#fff", width:"100%" }}>
      <Sider theme={"light"} style={{ display: "flex"}}>
        <Menu
          theme="light"
          mode="inline"
          defaultSelectedKeys={["1"]}
          onClick={handleMenuClick}
          style={{
            minWidth: "100%",
            height: "100%",
          }}
        >
          <Menu.SubMenu key="sub1" title="Authentication">
            <Menu.Item key="16">Login</Menu.Item>
            <Menu.Item key="17">Check-Mobile</Menu.Item>
          </Menu.SubMenu>

          <Menu.SubMenu key="sub2" title="Recharge">
            <Menu.Item key="1">Prepaid</Menu.Item>
            <Menu.Item key="2">check-Operator-circle</Menu.Item>
            <Menu.Item key="3">Get Plans</Menu.Item>

          </Menu.SubMenu>
          <Menu.SubMenu key="sub3" title="APES (I-PAY)">
            <Menu.Item key="18">Check Login</Menu.Item>
            <Menu.Item key="4">Daily Login</Menu.Item>
            <Menu.Item key="5">Withdrawal</Menu.Item>
            <Menu.Item key="6">Mini Statement</Menu.Item>
            <Menu.Item key="7">Balance Enquiry</Menu.Item>
          </Menu.SubMenu>
          <Menu.SubMenu key="sub4" title="APES (P-PAY)">
            <Menu.Item key="19">Check Login</Menu.Item>
            <Menu.Item key="8">Daily Login</Menu.Item>
            <Menu.Item key="9">Withdrawal</Menu.Item>
            <Menu.Item key="10">Mini Statement</Menu.Item>
            <Menu.Item key="11">Balance Enquiry</Menu.Item>
          </Menu.SubMenu>
          <Menu.SubMenu key="sub5" title="APES (C-PAY)">
            <Menu.Item key="20">Check Login</Menu.Item>
            <Menu.Item key="12">Daily Login</Menu.Item>
            <Menu.Item key="13">Withdrawal</Menu.Item>
            <Menu.Item key="14">Mini Statement</Menu.Item>
            <Menu.Item key="15">Balance Enquiry</Menu.Item>
          </Menu.SubMenu>
          <Menu.SubMenu key="sub9" title="DMT Fino">
          <Menu.Item key="33">Query Remitter</Menu.Item>
          <Menu.Item key="34">Remitter E-KYC</Menu.Item>
          <Menu.Item key="35">Register Remitter</Menu.Item>
          <Menu.Item key="36">Register Beneficiary</Menu.Item>
          <Menu.Item key="38">Delete Beneficiary</Menu.Item>
          <Menu.Item key="39">Transaction send otp</Menu.Item>
          <Menu.Item key="40">Transaction</Menu.Item>
        </Menu.SubMenu>
          <Menu.Item key="21">Bank List</Menu.Item>
          <Menu.Item key="22">ServicesWithCategories</Menu.Item>
          <Menu.SubMenu key="sub6" title="Operators">
            <Menu.Item key="23">All Operators </Menu.Item>
            <Menu.Item key="24">Cat-Wise Operators </Menu.Item>
          </Menu.SubMenu>
          <Menu.SubMenu key="sub7" title="Risk Management">
            <Menu.Item key="25">RiskByID</Menu.Item>
           
          </Menu.SubMenu>
          <Menu.SubMenu key="sub8" title="Settelment">
          <Menu.Item key="26">Add Account</Menu.Item>
          <Menu.Item key="31">Verify Bank Account</Menu.Item>
          <Menu.Item key="27">Get user accounts</Menu.Item>
          <Menu.Item key="28">Create-Request</Menu.Item>
          <Menu.Item key="29">Wallet 2 Wallet</Menu.Item>
          <Menu.Item key="30">Get Username</Menu.Item>

         
        </Menu.SubMenu>
        <Menu.SubMenu key="sub10" title="User">
          <Menu.Item key="41">Add User</Menu.Item>
          <Menu.Item key="42">Update Profile</Menu.Item>
          <Menu.Item key="43">get User Kyc</Menu.Item>
          <Menu.Item key="44">Get Kyc DocFiles</Menu.Item>
          <Menu.Item key="45">uploadUserKycDocFiles</Menu.Item>
          <Menu.Item key="46">UpdateUserKycDocFiles</Menu.Item>
          <Menu.Item key="47">Aadhaar Generate OTP</Menu.Item>
          <Menu.Item key="48">Aadhaar Validate OTP</Menu.Item>
          <Menu.Item key="55">Get Users</Menu.Item>
         
        </Menu.SubMenu>
        </Menu>
      </Sider>
      <Layout style={{ width: "80%"}}>
        <Content
          style={{
            margin: "0 12px",
            padding: 24,
            backgroundColor: "#fff",
            borderRadius: "8px",
          }}
        >
          <Docs apiData={selectedApi} />
        </Content>
      </Layout>
    </Layout>
  );
};

export default ApiDoc;
