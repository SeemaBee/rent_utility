import apiClient from "../apiClient";
import { ENDPOINTS } from "../apiUrls";
import NetInfo from "@react-native-community/netinfo";

export const updateProfileApi = async (
  name: string,
  email: string,
  phone: string,
  address: string,
) => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.post(
      ENDPOINTS.editProfile,
      { name, email, phone, address, country_code: "+91" },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};

export const changePasswordApi = async (
  current_password: string,
  new_password: string,
  new_password_confirmation: string
) => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.post(
      ENDPOINTS.changePassword,
      { current_password, new_password, new_password_confirmation },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};

export const faqApi = async () => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.get(ENDPOINTS.faq, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};

export const clearDataApi = async () => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.delete(ENDPOINTS.clearData, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};

export const getUserApi = async () => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.get(ENDPOINTS.getUserProfile, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};

export const updateProfileImage = async (data: Object) => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.post(ENDPOINTS.updateProfileImage, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};

export const deleteProfileImage = async () => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.delete(ENDPOINTS.deleteProfileImage, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};

export const updateProfile = async (data: Object) => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.post(ENDPOINTS.updateProfile, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};
