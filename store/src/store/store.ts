import { configureStore } from '@reduxjs/toolkit'
import { authReducer } from './auth/authSlice'
import { useDispatch, useSelector } from 'react-redux'
import { CateoggryReducer } from './cateogry/cateogrySlice'
import cartSlice from './cart/cartSlice'
import favoritesSlice from './favorites/favoritesSlice'
import ordersReducer from '@/components/orders/ordersSlice'
export const store = configureStore({
  reducer: {   auth: authReducer, cateogry:CateoggryReducer ,cart:cartSlice, favorites: favoritesSlice, orders: ordersReducer}
})
export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>()

