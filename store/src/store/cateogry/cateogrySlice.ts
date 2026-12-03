import { createSlice } from '@reduxjs/toolkit'
import type { cateogry, loadingState } from '../Types';
import { fetchCateogies } from './cateogrythunk';


export interface Cateoggrystate {
  cateogry: cateogry[] | null,
  loading: loadingState,

  error: string | null,
}

const initialState: Cateoggrystate = {
  cateogry: null,
  loading: 'idle',
  error: null,

};

const Cateoggrylice = createSlice({
  name: 'cateogry',
  initialState,
  reducers: {
  },
  extraReducers: (builder) => {
    builder.addCase(fetchCateogies.fulfilled, (state, action) => {
      state.cateogry = action.payload ?? null;
      state.loading = 'succeeded';
      state.error = null;


    }).addCase(fetchCateogies.rejected, (state, action) => {
      state.loading = 'failed';
      state.error = action.error.message ?? null;
      console.error('User registration failed:', action.error);
    }).addCase(fetchCateogies.pending, (state) => {
      state.loading = 'pending';
    })
  },
})

export const CateoggryReducer = Cateoggrylice.reducer;