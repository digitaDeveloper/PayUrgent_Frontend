import api from "./axios/api";
import { apiUrl } from "../utils/constant";

export const checkOperatorCircle = async (mobileno) => {
  try {
    const response = await api.get(`/common/checkOperator-circle`, {
      params: { mobileno },
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const getPlan = async (mobileNumber,circle, operatorCode) => {
  try {
    const response = await api.get(`/common/getPlan`, {
      params: { mobileNumber, circle, operatorCode },
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const getROffer = async (mobileno, operatorCode) => {
  try {
    const response = await api.get(`/common/getROffer`, {
      params: { mobileno, operatorCode },
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};


export const checkUserInfo = async(opCode, mobileNumber) => {
  try {
    const response = await api.get(`/common/getDthUserInfo`, {
      params: { opCode, mobileNumber },
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
