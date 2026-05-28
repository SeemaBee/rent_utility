import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import buildingReducer from "./slices/buildingSlice";
import flatReducer from "./slices/flatSlice";
import accountingReducer from "./slices/accountingSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    building: buildingReducer,
    flat: flatReducer,
    accounting: accountingReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
