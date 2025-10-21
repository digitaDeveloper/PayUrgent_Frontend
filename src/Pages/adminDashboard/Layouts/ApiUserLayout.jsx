import React, { useState, useEffect } from "react";
import logo from "../../../assets/img/1.png";
import {
  DashboardOutlined,
  FundOutlined,
  MobileOutlined,
  PieChartOutlined,
  UserAddOutlined,
} from "@ant-design/icons";
import { Menu, Layout } from "antd";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import Auth from "../auth/Auth";
import AppHeader from "../../../Components/adminheader";
import { getServicesWithCategories } from "../../../service/Services";
import Category from "../../../Components/Category/Category";
import { apiUrl } from "../../../utils/constant";
import "../../../assets/css/bootstrap.min.css";
import {
  AnalyticsOutlined,
  Api,
  Dashboard,
  DashboardCustomize,
  SupportAgentOutlined,
} from "@mui/icons-material";
import { jwtDecode } from "jwt-decode";

const { Header, Content, Sider } = Layout;

const ApiUserLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [servicesWithCategories, setServicesWithCategories] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  const toggleCollapsed = () => {
    setCollapsed(!collapsed);
  };
  const {fullName,userType} = jwtDecode(localStorage.getItem('token'))

  const getItem = (label, key, icon, children, onClick) => {
    return {
      key,
      icon,
      children,
      label: onClick ? <div style={{width: "100%"}} onClick={onClick}>{label}</div> : label,
    };
  };

  useEffect(() => {
    const fetchServicesWithCategories = async () => {
      try {
        const response = await getServicesWithCategories();
        setServicesWithCategories(response.services);
      } catch (error) {
        console.error("Failed to fetch services with categories", error);
      }
    };

    fetchServicesWithCategories();
  }, []);

  const handleCategoryClick = (service, category) => {
    navigate(`/admin/${category.categoryType}`, {
      state: {
        categories: service.categories,
        active: category.id,
        activeService: service.id,
      },
    });
  };



  const items = [
    getItem(
      "Dashboard",
      "1",
      <DashboardCustomize style={{ width: 20, height: 20 }} />,
      null,
      () => navigate("/apiuser/", {
        activeService: "1"
      })
    ),
    getItem(
      "Reports",
      "1001",
      <AnalyticsOutlined style={{ width: 20, height: 20 }} />,
      null,
      () => navigate("/apiuser/Reports", {
        activeService: "1001"
      })
    ), getItem(
        "developer Api",
        "1002",
        <Api style={{ width: 20, height: 20 }} />,
        null,
        () => navigate("/apiuser/Developerapi", {
            activeService: "1002"
          })
      ),getItem(
        "Api Docs",
        "1003",
        <Api style={{ width: 20, height: 20 }} />,
        null,
        () => navigate("/apiuser/apidocument", {
            activeService: "1003"
          })
      )
  ];

  const { categories, active } = location.state || {};

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header style={{ height: "80px", paddingBottom: "5px" }}>
        <AppHeader
          services={servicesWithCategories}
          toggleCollapsed={toggleCollapsed}
        />
      </Header>
      <Layout style={{ height: "calc(100vh -80px)" }}>
        <Sider
          trigger={null}
          collapsible
          collapsed={collapsed}
          onCollapse={toggleCollapsed}
          style={{
            background: "white",
            zIndex: "998",
            minWidth: '270px',
            Width: '270px',
            maxWidth: '270px',

          }}
        >
          {!collapsed && (
            <div className="demo-logo-vertical d-flex justify-content-center mb-3">
              <div class="sidebar-info">
                <p>Hello</p>
                <h1>{fullName}</h1>
                <h6 class="text-muted">API PARTNER</h6>
                
              </div>
            </div>
          )}
          <Menu
            theme="light"
            defaultSelectedKeys={["1"]}
            mode="inline"
            inlineCollapsed={collapsed}
            items={items}
          />
        </Sider>
        <Layout>
          <Content style={{ padding: "20px" }}>
            
              <Outlet />
            
        
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default ApiUserLayout;
