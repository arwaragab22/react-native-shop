import { useAppSelector } from "@/store/store";

export function useAuth() {
  const user = useAppSelector((state) => state.auth.user);
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const loading = useAppSelector((state) => state.auth.loading);
  const error = useAppSelector((state) => state.auth.error);
  const authInitialized = useAppSelector((state) => state.auth.authInitialized);

  return { user, isAuthenticated, loading, error, authInitialized };
}
