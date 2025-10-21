import api from "./axios/api";
import { apiUrl } from "../utils/constant";

export async function validateUser(email) {
  try {
    const response = await api.post(
      "/users/login",
      {
        email: email.email,
        otp: email.otp,
        platform : email.platform,
        identifier : email.identifier
      },
      {
        withCredentials: true,
      }
    );
    localStorage.setItem('auth' , true);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function riskInfoByID(userID) {
  try {
    const response = await api.get(
      `/risk/byid/${userID}`,
      {
        withCredentials: true,
      }
    );
   
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

