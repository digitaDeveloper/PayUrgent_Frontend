import api from "./axios/api";
import { apiUrl } from "../utils/constant";

export const getAllOperator = async (id) => {
  try {
    const response = await api.post(
        `/operator/getopraterbyid`,
        { id },
        {
          withCredentials: true,
        }
      );
      return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
