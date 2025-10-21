import { apiUrl } from "../utils/constant";
import api from "./axios/api";

export const addTranx = async (tranxData) => {
  try {
    const response = await api.post(`${apiUrl}/userTransaction`, tranxData, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const getLatestCashData = async () => {
  try {
    const response = await api.get(`/cash`, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};


export async function getCommissions() {
  try {
    const response = await api.get(`/commission/getAllCommissionsOfuser`, {
      withCredentials: true,
    });
    return response.data.allCommissions;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export const getAllTranx = async () => {
  try {
    const response = await api.get(`/transaction`, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const getFundsOn = async () => {
  try {
    const response = await api.get("/fund/on", {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const getUser = async () => {
  try {
    const response = await api.get(`/users/getUserMatrix`, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const getUserWithCredits = async () => {
  try {
    const response = await api.get("/users/with-credits", {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const getCreditsData = async () => {
  try {
    const response = await api.get("/users/credits", {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
