import api from "./axios/api";

export const initKyc = async (body) => {
  try {
    const response = await api.post(`/apes/initKyc`, body, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const verifyOtp = async (body) => {
  try {
    const response = await api.post(`/apes/vkyc`, body, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export async function generateOTP(aadharNo) {
  try {
    const response = await api.post(
      "/api/aadhaar-otp",
      { id_number: aadharNo, document_type: "Aadhaar OTP Validation" },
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

export async function validateOTP(otp, reqId) {
  try {
    const response = await api.post(
      "/api/aadhaar-submit-otp",
      {
        otp: otp,
        client_id: reqId,
      },
      {
        withCredentials: true,
      }
    );
    return response.data;
  } catch (error) {
    console.error(error);
    throw error?.response.data.message;
  }
}

export const addUser = async (userData) => {
  try {
    const response = await api.post("/users", userData, {
      withCredentials: true,
    });
    return response.data.user;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const getUserWithId = async (userid) => {
  try {
    const response = await api.get(`/users/getuserinfo/${userid}`, {
      withCredentials: true,
    });
    return response.data.user;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const UpdateUserInfo = async (data, userid) => {
  try {
    const response = await api.patch(
      `/users/updateuser`,
      { userData: { ...data }, userId: userid },
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const getUserKyc = async (userId) => {
  try {
    const response = await api.get(`/users-kyc?userId=${userId}`, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const getUserKycFiles = async (userId) => {
  try {
    const response = await api.get(`/users-kyc/files/${userId}`, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const uploadDoc = async (userid, doctype, formdata) => {
  console.log(userid, doctype, formdata);

  try {
    const response = await api.post(
      `/users-kyc/upload/${userid}/${doctype}`,
      formdata,
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
