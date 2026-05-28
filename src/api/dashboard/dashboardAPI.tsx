import NetInfo from "@react-native-community/netinfo";
import apiClient from "../apiClient";
import { ENDPOINTS } from "../apiUrls";

type GetBuildingApiParams = {
  page: number;
  sort_by?: string;
  sort_order?: string;
};

export const addBuildingApi = async (data: any) => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.post(ENDPOINTS.addBuilding, data);
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};

export const editBuildingApi = async (data: any, id: number) => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.put(
      `${ENDPOINTS.deleteBuilding}/${id}`,
      data
    );
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};

export const getBuildingApi = async ({
  page,
  sort_by,
  sort_order,
}: GetBuildingApiParams) => {
  const netState = await NetInfo.fetch();

  const params: Record<string, any> = {};

  if (page !== undefined) params.page = page;
  if (sort_by) params.sort_by = sort_by;
  if (sort_order) params.sort_order = sort_order;

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.get(ENDPOINTS.getBuildings, { params });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};

export const deleteBuildingApi = async (id: string) => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.delete(
      `${ENDPOINTS.deleteBuilding}/${id}`
    );
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};

export const getFlatsApi = async ({
  page,
  sort_order,
}: GetBuildingApiParams) => {
  const netState = await NetInfo.fetch();

  const params: Record<string, any> = {};

  if (page !== undefined) params.per_page = page;
  if (sort_order) params.sort_order = sort_order;

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.get(ENDPOINTS.getFlats, { params });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};

export const addFlatApi = async (data: FormData) => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.post(ENDPOINTS.addFlat, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};

export const deleteFlatApi = async (id: string) => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error("No internet connection");
  }

  try {
    const response = await apiClient.delete(`${ENDPOINTS.deleteFlat}/${id}`);
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? "Something went wrong");
  }
};
