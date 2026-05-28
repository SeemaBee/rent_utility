import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Tenant = {
  id: number;
  flat_id: number;
  aadhar_image: string;
  phone_number: string;
  tenant_name: string;
};

export type FlatItem = {
  id: number;
  building_id: number;
  flat_number: string;
  rent_amount: string;
  rent_due_date: string;
  user_id: number;
  tenant: Tenant;
};

const defaultFlat: FlatItem = {
  id: 0,
  building_id: 0,
  flat_number: "",
  rent_amount: "",
  rent_due_date: "",
  user_id: 0,
  tenant: <Tenant>{},
};

type FlatState = {
  flats: FlatItem[];
  flat: FlatItem;
};

const initialState: FlatState = {
  flats: [],
  flat: defaultFlat,
};

const buildingSlice = createSlice({
  name: "building",
  initialState,
  reducers: {
    setFlat: (state, action: PayloadAction<FlatItem>) => {
      state.flat = action.payload;
    },
    setFlats: (state, action: PayloadAction<FlatItem[]>) => {
      state.flats = action.payload;
    },
    clearFlats: (state) => {
      state.flats = [];
    },
  },
});

export const { setFlats, setFlat, clearFlats } = buildingSlice.actions;

export default buildingSlice.reducer;
