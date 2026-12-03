import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface FavoriteState {
  productid: string;
}

const initialState: FavoriteState[] = [];

export const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addToFavorites: (state, action: PayloadAction<FavoriteState>) => {
      const exists = state.some((item) => item.productid === action.payload.productid);
      if (!exists) state.push(action.payload);
    },
    setFavorites: (_state, action: PayloadAction<FavoriteState[]>) => {
      return action.payload;
    },
    removeFromFavorites: (state, action: PayloadAction<FavoriteState>) => {
      return state.filter((item) => item.productid !== action.payload.productid);
    },
  },
});

export const { addToFavorites, setFavorites, removeFromFavorites } = favoritesSlice.actions;

export default favoritesSlice.reducer;
