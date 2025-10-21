import api from "./axios/api";

export const postRecharge = async (data) => {
  try {
    const response = await api.post(`/common/recharge-master`, data, {
      withCredentials: true,
    });
    
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};


export const getUserRecentRecharges = async (req, res) => {
    try {
        const response = await api.get(`/common/getUserRecentRecharges`, {
          withCredentials: true,
        });
        
        return response.data.recharges;
      } catch (error) {
        console.error(error);
        throw error;
      }
}