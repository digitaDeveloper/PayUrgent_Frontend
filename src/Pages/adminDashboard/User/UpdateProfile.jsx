import { BankOutlined, UserAddOutlined, UserOutlined, UserSwitchOutlined } from "@ant-design/icons";
import { Layout, Menu } from "antd";
import React, { useState } from "react";
import AddUser from "./AddUser";
import EditUser from "./EditUser";
import EditCompanyInfo from "./EditCompanyInfo";
import { LocalPostOffice, Verified } from "@mui/icons-material";
import UpdateBank from "./UpdateBank";
import UpdateKyc from "./UpdateKyc";

const { Content, Sider } = Layout;



const UpdateProfile = () => {
  // State to keep track of which menu item is selected
  const [selectedKey, setSelectedKey] = useState("1");

  // Menu items
  const items = [
    {
      label: "Personal Information",
      key: "1",
      icon: <UserOutlined style={{ width: 20, height: 20 }} />,
    },{
      label: "Company/Shop Info",
      key: "2",
      icon: <LocalPostOffice style={{ width: 20, height: 20 }} />,
    },{
      label: "Bank Info",
      key: "3",
      icon: <BankOutlined style={{ width: 20, height: 20 }} />,
    },
    {
      label: "Update KYC",
      key: "4",
      icon: <UserSwitchOutlined style={{ width: 20, height: 20 }} />,
    },
  ];

  // Function to handle menu selection
  const onMenuSelect = ({ key }) => {
    setSelectedKey(key);
  };

  // Function to render the appropriate component based on the selected key
  const renderContent = () => {
    switch (selectedKey) {
      case "1":
        return <EditUser />;
      case "2":
        return <EditCompanyInfo />;
      case "3":
        return <UpdateBank />;  
      case "4":
        return <UpdateKyc />;
      default:
        return <Information />;
    }
  };

  return (
    <div>
      <Layout>
        <Sider
          style={{ height: "85vh", backgroundColor: "white" }}
          width={250}
        >
          <Menu
            mode="inline"
            defaultSelectedKeys={["1"]}
            onClick={onMenuSelect}
            items={items}
            style={{ height: "100%" }}
          />
        </Sider>
        <Layout style={{ paddingLeft: "0px" }}>
          <Content
            style={{
             
              overflow: "initial",
              backgroundColor: "white",
              padding: "10px",
            }}
          >
            {/* Render the selected component */}
            {renderContent()}
          </Content>
        </Layout>
      </Layout>
    </div>
  );
};

export default UpdateProfile;
