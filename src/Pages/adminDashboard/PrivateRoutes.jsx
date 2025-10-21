import React, { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import {jwtDecode} from "jwt-decode"; // jwtDecode should not be destructured
import LogoutWarning from "../../Components/Popups/LogoutWarning";
import ApiUserLayout from "./Layouts/ApiUserLayout";
import AdminLayout from "./Layouts/Layout";

const PrivateRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem("token");
  const location = useLocation();

  const [isOpen, setOpen] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (token) {
      try {
        debugger
        const decodedJwt = jwtDecode(token);

        // Check token expiration
        
          setUserRole(decodedJwt.userType); // Set user role from token
        
      } catch (error) {
        console.error("Token decoding failed:", error);
        setOpen(true); // Handle decoding errors
      }
    } else {
      setOpen(true); // No token found
    }
    setIsLoading(false); // Stop loading after userRole is set or token is invalid
  }, [location, token]);

  if (isLoading) {
    return <div>Loading...</div>; // Show loading while processing
  }

  if (isOpen) {
    return <LogoutWarning isOpen={isOpen} />;
  }

  if (!token) {
    setOpen(true)
  }

  if (!allowedRoles.includes(userRole.toLowerCase())) {
    return <h1>You are not allowed to access this page.</h1>;
  }

  // Conditionally render different layouts based on role
  if (userRole === "apiuser") {
    return <ApiUserLayout>{children}</ApiUserLayout>;
  } else {
    return <AdminLayout>{children}</AdminLayout>;
  }
};

export default PrivateRoute;
