import AsyncStorage from "@react-native-async-storage/async-storage";
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";


export
type UserItem = {
  id: number;
  name: string;
  email: string;
  otp: string;
  address: string;
  phone: string;
};

const defaultUser: UserItem = {
  email: "",
  id: 0,
  name: "",
  otp: "",
  address: "",
  phone: "",
};

type AuthState = {
  token: string;
  user: UserItem;
};

const initialState: AuthState = {
  token: "",
  user: defaultUser,
};

export const saveUser = createAsyncThunk(
  "auth/saveUser",
  async (user: UserItem, { dispatch }) => {
    await AsyncStorage.setItem("userData", JSON.stringify(user));
    dispatch(setUser(user));
  }
);

export const removeUser = createAsyncThunk(
  "auth/removeUser",
  async (_, { dispatch }) => {
    await AsyncStorage.removeItem("userData");
    dispatch(logout());
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserItem>) => {
      console.log("payload :: ", action.payload);
      state.user = action.payload;
    },
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
    logout: (state) => {
      state.token = "";
      state.user = defaultUser;
    },
  },
});

export const { setUser, setToken, logout } = authSlice.actions;

export default authSlice.reducer;
