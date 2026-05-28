import NetInfo from "@react-native-community/netinfo";
import apiClient from "../apiClient";
import { ENDPOINTS } from "../apiUrls";

export const formatErrorMessages = (
  errorObj: Record<string, string | string[]>
): string => {
  if (!errorObj || typeof errorObj !== "object") return "";

  const fields = Object.keys(errorObj);

  if (fields.length === 0) return "";
  const firstMsg = Object.values(errorObj)[0] as string;
  const baseMessage = firstMsg.replace(/^The\s+\w+\s+/i, "");

  const formattedFields =
    fields.length === 1
      ? fields[0]
      : fields.slice(0, -1).join(", ") + " and " + fields.slice(-1);

  return `The ${formattedFields} ${baseMessage}`;
};

export const signUpApi = async (
  name: string,
  email: string,
  password: string
) => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.post(ENDPOINTS.signUp, {
      name,
      email,
      password,
    });
    console.log("Response :: ", response);
    console.log("Response.data :: ", response.data);
    return response.data;
  } catch (error: any) {
    if (error.response.status === 422) {
      console.log(error?.response?.data?.errors);
      let errors = error?.response?.data?.errors;
      let newErr = formatErrorMessages(errors);
      throw new Error(newErr);
    } else {
      throw new Error(error?.response?.data?.message ?? "Something went wrong");
    }
  }
};

export const verifyOtp = async (email: string, otp: string) => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.post(ENDPOINTS.verifyOtp, { email, otp });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};

export const resendOtp = async (email: string) => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.post(ENDPOINTS.resendOtp, { email });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};

export const logoutApi = async () => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.post(ENDPOINTS.logout);
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};

export const loginApi = async (email: string, password: string) => {
  const netState = await NetInfo.fetch();
  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.post(ENDPOINTS.login, { email, password });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};

export const forgotPasswordApi = async (email: string) => {
  const netState = await NetInfo.fetch();
  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.post(ENDPOINTS.forgotPassword, { email });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};

export const resetPasswordApi = async (email: string, new_password: string) => {
  const netState = await NetInfo.fetch();
  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.post(ENDPOINTS.resetPassword, {
      email,
      new_password,
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};
