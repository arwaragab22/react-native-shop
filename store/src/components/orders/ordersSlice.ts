import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchOrdersRequest, type Order } from "./ordersApi";
import type { loadingState } from "@/store/Types";

type OrdersState = {
  orders: Order[];
  loading: loadingState;
  error: string | null;
  loadedUserId: string | null;
};

const initialState: OrdersState = {
  orders: [],
  loading: "idle",
  error: null,
  loadedUserId: null,
};

export const fetchOrders = createAsyncThunk(
  "orders/fetchOrders",
  async (userId: string) => ({
    userId,
    orders: await fetchOrdersRequest(),
  }),
);

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state, action) => {
        state.loading = "pending";
        state.error = null;
        if (state.loadedUserId !== action.meta.arg) {
          state.orders = [];
        }
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.orders = action.payload.orders;
        state.loadedUserId = action.payload.userId;
        state.loading = "succeeded";
        state.error = null;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = "failed";
        state.loadedUserId = action.meta.arg;
        state.orders = [];
        state.error = action.error.message ?? "Could not load orders";
      });
  },
});

export default ordersSlice.reducer;
