import api from "./axios/api";

export const getServicesWithCategories = async () => {
    try {
      const response = await api.get(`/service/getServicesWithCategories`, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };
  


  export async function getBankList(){
    try {
      const response = await api.get("/bank/getBanks", {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message || "Something went wrong!";
      return { error: true, message: errorMessage };
    }
  }


  export const getUser = async () => {
    try {
      const response = await api.get("/users", { withCredentials: true });
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };
  
  export async function getState() {
    try {
      const response = await api.get("/common/state", {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }