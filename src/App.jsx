import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";

import Maintenance from "./Pages/maintenance/Maintenance";
import ComingSoon from "./Pages/coming-soon/ComingSoon";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import BackToTop from "./Components/BackToTop";
import ErrorPage from "./Pages/error-page/ErrorPage";
import { useEffect, useState } from "react";
import Editor from "./Pages/adminDashboard/Editor/Editor";
import DashBoard from "./Pages/adminDashboard/Dashbaord/DashBoard";
import AdminLayout from "./Pages/adminDashboard/Layouts/Layout";
import Prepaid from "./Pages/adminDashboard/Prepaid";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PrivateRoute from "./Pages/adminDashboard/PrivateRoutes";
import Postpaid from "./Pages/adminDashboard/Recharge/Postpaid";
import ErrorBoundary from "./Pages/adminDashboard/auth/ErrorBoundary";
import DTH from "./Pages/adminDashboard/Recharge/Dth";
import Main from "./Pages/adminDashboard/Reports/Main";
import FundTransfer from "./Pages/adminDashboard/Fund/FundTransfer";
import AepsIndex from "./Pages/adminDashboard/Aeps/AepsIndex";
import PaySprintTransfer from "./Pages/adminDashboard/MoneyTransfer/PaySprint";
import MoneyIndex from "./Pages/adminDashboard/MoneyTransfer/MoneyIndex";
import WithOnboardingCheck from "./Pages/adminDashboard/MoneyTransfer/WithOnboardingCheck";
import ChatComponent from "./Pages/adminDashboard/SupportSystem/ChatComponent";
import AepsCredoPayIndex from "./Pages/adminDashboard/Aeps/AepsCredoPay/AepsCredoPayIndex";
import WithOnboarding from "./Pages/adminDashboard/Aeps/AepsCredoPay/WithOnboardingCheck";
import Userlist from "./Pages/adminDashboard/User/Userlist";
import AddUser from "./Pages/adminDashboard/User/AddUser";
import UpdateProfile from "./Pages/adminDashboard/User/UpdateProfile";
import AepsCredoPayIndexBank3 from "./Pages/adminDashboard/Aeps/ApesPaySprint/Bank3/AepsPaySprintIndexBank3";
import AepsPaySprintIndexBank1 from "./Pages/adminDashboard/Aeps/ApesPaySprint/Bank1/AepsPaySprintIndexBank1";
import AepsPaySprintIndexBank2 from "./Pages/adminDashboard/Aeps/ApesPaySprint/Bank2/AepsPaySprintIndexBank2";
import AepsPaySprintIndexBank3 from "./Pages/adminDashboard/Aeps/ApesPaySprint/Bank3/AepsPaySprintIndexBank3";
import WithOnboardingPaySprint from "./Pages/adminDashboard/Aeps/ApesPaySprint/Bank1/WithOnboardingCheck";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Pages/Homepage/Home"
import About from "./Pages/Homepage/HomeComponents/About/About";
import Product from "./Pages/Homepage/HomeComponents/Product/Product";
import Contact from "./Pages/Homepage/HomeComponents/Contact/Contact";
import Login from "./Pages/Homepage/HomeComponents/Login/Login";
import Banking from './Pages/Homepage/HomeComponents/Services/Banking'
import UtilityBill from './Pages/Homepage/HomeComponents/Services/UtilityBil'
import Insurance from './Pages/Homepage/HomeComponents/Services/Insurance'
import Travel from './Pages/Homepage/HomeComponents/Services/Travel'
import EGovernance from './Pages/Homepage/HomeComponents/Services/EGovernance'
import NeoBanking from './Pages/Homepage/HomeComponents/Services/NeoBanking'
import Developerapi from "./Pages/ApiPanel/Developerapi";
import ApiDoc from "./Pages/ApiPanel/ApiDoc";
import PaySprintBank2Transfer from "./Pages/adminDashboard/MoneyTransfer/Paysprintbank2";
import WithOnboardingPaySprintBank2 from "./Pages/adminDashboard/Aeps/ApesPaySprint/Bank2/WithOnboardingCheck";
const queryClient = new QueryClient();
function App() {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 50); // Change the delay as needed

    // Clear the timer when the component unmounts
    return () => clearTimeout(timer);
  }, []);

  const isSpecialRoute =
    location.pathname.includes("maintenance") ||
    location.pathname.includes("coming-soon") ||
    location.pathname.includes("error-404");

  useEffect(() => {
    const handlePopstate = () => {
      window.location.reload(); // Refresh the page on popstate event (back button)
    };

    window.addEventListener("popstate", handlePopstate);

    return () => {
      window.removeEventListener("popstate", handlePopstate);
    };
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to the top when the component mounts
  }, [location.pathname]);

  const isAdminRoute = location.pathname.includes("admin");
  const isApiRoute = location.pathname.includes("apiuser");


  return (
    <>
      <QueryClientProvider client={queryClient}>
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
        {isLoading ? (
          <div id="ht-preloader">
            <div className="loader clear-loader">
              <img src="images/loader.gif" alt="" />
            </div>
          </div>
        ) : (
          // Rest of your JSX code
          <>
            {isSpecialRoute? (
              <Routes>
                <Route path="/maintenance" element={<Maintenance />} />
                <Route path="/coming-soon" element={<ComingSoon />} />
                <Route path="/error-404" element={<ErrorPage />} />
              </Routes>
            ) : (
              <div
                className="page-wrapper"
              >
              {!(isAdminRoute || isApiRoute) ? (
                <Navbar />
              ) : (
                ""
              )}
              
                <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/product" element={<Product />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
                <Route path="banking-service" element={<Banking />} />
                <Route path="utility-bill-payment" element={<UtilityBill />} />
                <Route path="insurance" element={<Insurance />} />
                <Route path="travel" element={<Travel />} />
                <Route path="e-governance" element={<EGovernance />} />
                <Route path="neo-banking" element={<NeoBanking />} />

                  <Route
                    path="/admin/*"
                    element={
                      <PrivateRoute allowedRoles={['distributor', "retailer", "admin" , "masterdistributor","referal"]} />
                        
                    }
                  >
                    <Route index element={<DashBoard />} />
                    <Route path="editor" element={<Editor />} />
                    <Route path="Prepaid" element={<Prepaid />} />
                    <Route path="postpaid" element={<Postpaid />} />
                    <Route path="Dth" element={<DTH />} />
                    <Route path="Reports" element={<Main />} />
                    <Route path="fund" element={<FundTransfer />} />
                    <Route path="userlist" element={<Userlist />} />
                    <Route path="adduser" element={<AddUser />} />
                    <Route path="updateprofile" element={<UpdateProfile />} />

                    <Route path="support" element={<ChatComponent />} />

                    <Route
                      path="aeps1"
                      element={
                        <WithOnboardingCheck>
                          <AepsIndex />
                        </WithOnboardingCheck>
                      }
                    />

                    <Route
                    path="aeps3"
                    element={
                      <WithOnboardingCheck>
                        <AepsCredoPayIndex />
                      </WithOnboardingCheck>
                    }
                  />

                    <Route
                      path="bank1"
                      element={
                        <WithOnboardingPaySprint>
                          <AepsPaySprintIndexBank1 />
                        </WithOnboardingPaySprint>
                      }
                    />

                    <Route
                      path="bank2"
                      element={
                        <WithOnboardingPaySprintBank2>
                          <AepsPaySprintIndexBank2 />
                        </WithOnboardingPaySprintBank2>
                      }
                    />

                    <Route
                      path="bank3"
                      element={
                        <WithOnboardingPaySprint>
                          <AepsPaySprintIndexBank3 />
                        </WithOnboardingPaySprint>
                      }
                    />

                    <Route
                      path="money1"
                      element={
                        <WithOnboardingCheck>
                          <MoneyIndex />
                        </WithOnboardingCheck>
                      }
                    />
                    <Route
                      path="money2"
                      element={
                        <WithOnboardingCheck>
                          <PaySprintTransfer />
                        </WithOnboardingCheck>
                      }
                    />

<Route
                      path="money3"
                      element={
                        <WithOnboardingCheck>
                          <PaySprintBank2Transfer />
                        </WithOnboardingCheck>
                      }
                    />
                  </Route>

                  <Route
                   path="/apiuser/*"
                  element={
                    <PrivateRoute allowedRoles={['apiuser',"admin"]} />
                      
                  }
                >
                  <Route index element={<DashBoard />} />
                  <Route path="Reports" element={<Main />} />
                  <Route path="updateprofile" element={<UpdateProfile />} />
                  <Route path="Developerapi" element={<Developerapi />} />
                  <Route path="apidocument" element={<ApiDoc />} />

          
                </Route>

                </Routes>
                {!(isAdminRoute || isApiRoute) && !location.pathname.includes("login") ? (
                  <Footer />
                ) : (
                  ""
                )}

              </div>
            )}
          </>
        )}
      </QueryClientProvider>
    </>
  );
}

export default App;
