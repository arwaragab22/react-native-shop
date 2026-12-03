import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { doc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  asFavorites,
  clearGuestFavorites,
  mergeFavorites,
  readGuestFavorites,
} from "@/store/favorites/service/favoritesservice";
import { getFavoritesdata } from "@/store/favorites/service/getFavorites";
import { setFavorites } from "@/store/favorites/favoritesSlice";
import type { AuthUser } from "@/store/Types";
import { useAppDispatch, type RootState } from "@/store/store";

let syncVersion = 0;

export function beginFavoriteMutation() {
  syncVersion += 1;
}

async function readFavorites(user: AuthUser | null, version: number) {
  if (!user?.uid) return readGuestFavorites();

  const remote = asFavorites(await getFavoritesdata(user));
  const guest = readGuestFavorites();
  if (guest.length === 0) return remote;

  const merged = mergeFavorites(remote, guest);
  if (version !== syncVersion) return merged;
  await setDoc(doc(db, "favorites", user.uid), {
    userId: user.uid,
    items: merged,
  });
  if (version !== syncVersion) return merged;
  clearGuestFavorites();
  return merged;
}

export function useSyncFavorites() {
  const dispatch = useAppDispatch();
  const { authInitialized, user } = useSelector((state: RootState) => state.auth);
  const authReady = authInitialized;
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!authReady) return;
    const version = ++syncVersion;
    let cancelled = false;

    async function loadFavorites() {
      setError(false);
      try {
        const stored = await readFavorites(user, version);
        if (cancelled || version !== syncVersion) return;
        dispatch(setFavorites(stored));
      } catch {
        if (!cancelled && version === syncVersion) setError(true);
      } finally {
        if (!cancelled && version === syncVersion) setReady(true);
      }
    }

    setReady(false);
    loadFavorites();
    return () => {
      cancelled = true;
    };
  }, [authReady, user, dispatch]);

  return { ready, error, authReady };
}
