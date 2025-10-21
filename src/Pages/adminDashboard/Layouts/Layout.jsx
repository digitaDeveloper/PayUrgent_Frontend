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
  Dashboard,
  DashboardCustomize,
  SupportAgentOutlined,
} from "@mui/icons-material";
import { jwtDecode } from "jwt-decode";

const { Header, Content, Sider } = Layout;

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [servicesWithCategories, setServicesWithCategories] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  const toggleCollapsed = () => {
    setCollapsed(!collapsed);
  };
  const {fullName} = jwtDecode(localStorage.getItem('token'))

  const getItem = (label, key, icon, children, onClick) => {
    return {
      key,
      icon,
      children,
      label: onClick ? <div style={{width: '100%'}} onClick={onClick}>{label}</div> : label,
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
    debugger
    navigate(`/admin/${category.categoryType}`, {
      state: {
        categories: service.categories,
        active: service.categories[0].id,
        activeService: service.id,
      },
    });
  };

  const serviceMenuItems = Object.entries(servicesWithCategories).map(
    ([serviceName, service]) => {
      
      if (serviceName != "Payment Gateway") {
       if(serviceName != "Settlement"){
        return getItem(
          serviceName,
          `service-${service.id}`,
          <img
            height={20}
            width={20}
            src={`https://cdn-icons-png.freepik.com/256/15/15874.png?ga=GA1.1.1634667728.1697718250&amp;semt=ais_hybrid`}
          />,
          null,
          () => handleCategoryClick(service, service.categories[0])
        );
       }
      }
    }
  );

  const items = [
    getItem(
      "Dashboard",
      "1",
      <DashboardCustomize style={{ width: 20, height: 20 }} />,
      null,
      () => navigate("/admin/")
    ),
    ...serviceMenuItems,
  
    getItem(
      "Reports",
      "1001",
      <AnalyticsOutlined style={{ width: 20, height: 20 }} />,
      null,
      () => navigate("/admin/Reports")
    ),
  ];
 {/* getItem(
    "Fund",
    "1002",
    <FundOutlined style={{ width: 20, height: 20 }} />,
    null,
    () => navigate("/admin/fund")
  ),*/}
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
                <h5>{fullName}</h5>
                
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
            {location.pathname.includes("Report") ||
            location.pathname.includes("fund") ||
            location.pathname.includes("support") ||
            location.pathname.includes("updateprofile") ||
            location.pathname.includes("user") ? (
              <Outlet />
            ) : (
              <Auth>
                {(!location.pathname.includes("Aeps") && categories) && (
                  <Category categories={categories} id={active} />
                )}
                <Outlet />
              </Auth>
            )}
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;
