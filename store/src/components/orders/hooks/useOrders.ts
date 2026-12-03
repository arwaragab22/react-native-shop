import { useEffect } from "react";
import { fetchOrders } from "@/components/orders/ordersSlice";
import { useAppDispatch, useAppSelector } from "@/store/store";

export function useOrders() {
  const dispatch = useAppDispatch();
  const userId = useAppSelector((state) => state.auth.user?.uid);
  const storedOrders = useAppSelector((state) => state.orders.orders);
  const storedLoading = useAppSelector((state) => state.orders.loading);
  const storedError = useAppSelector((state) => state.orders.error);
  const loadedUserId = useAppSelector((state) => state.orders.loadedUserId);
  const forCurrentUser = Boolean(userId) && loadedUserId === userId;

  useEffect(() => {
    if (!userId) return;
    if (storedLoading === "pending") return;
    if (forCurrentUser) return;
    dispatch(fetchOrders(userId));
  }, [dispatch, forCurrentUser, storedLoading, userId]);

  function reload() {
    if (!userId) return;
    dispatch(fetchOrders(userId));
  }

  return {
    orders: forCurrentUser ? storedOrders : [],
    loading: !userId ? "idle" : forCurrentUser ? storedLoading : "pending",
    error: forCurrentUser ? storedError : null,
    reload,
  };
}
