import apiClient from "../apiClient";
import { ENDPOINTS } from "../apiUrls";
import NetInfo from "@react-native-community/netinfo";

type GetNotificationApiParams = {
  page?: number;
};

export const notificationGetApi = async ({
  page,
}: GetNotificationApiParams = {}) => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }
  const params: Record<string, any> = {};
  if (page !== undefined) params.page = page;
  try {
    const response = await apiClient.get(ENDPOINTS.getNotification, {
      params,
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};
