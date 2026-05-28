import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type BuildingItem = {
  id: number;
  name: string;
  address: string;
  no_of_flats: number;
};

const defaultBuilding: BuildingItem = {
  id: 0,
  name: "",
  address: "",
  no_of_flats: 0,
};

type BuildingState = {
  buildings: BuildingItem[];
  building: BuildingItem;
};

const initialState: BuildingState = {
  buildings: [],
  building: defaultBuilding,
};

const buildingSlice = createSlice({
  name: "building",
  initialState,
  reducers: {
    setBuilding: (state, action: PayloadAction<BuildingItem>) => {
      state.building = action.payload;
    },
    setBuildings: (state, action: PayloadAction<BuildingItem[]>) => {
      state.buildings = action.payload;
    },
    clearBuildings: (state) => {
      state.buildings = [];
    },
  },
});

export const { setBuilding, setBuildings, clearBuildings } =
  buildingSlice.actions;

export default buildingSlice.reducer;
