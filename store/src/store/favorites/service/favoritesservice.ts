import { getAuth, onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { FavoriteState } from "../favoritesSlice";
import { debaunce } from "../hooks/debaunce";

const handleFavoritesDebounced = debaunce();
const GUEST_FAVORITES_KEY = "Favorites";

export function asFavorites(value: unknown): FavoriteState[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const productid = (item as Partial<FavoriteState>).productid;
    if (typeof productid !== "string" || !productid || seen.has(productid)) return [];
    seen.add(productid);
    return [{ productid }];
  });
}

export function readGuestFavorites(): FavoriteState[] {
  try {
    return asFavorites(JSON.parse(localStorage.getItem(GUEST_FAVORITES_KEY) ?? "[]"));
  } catch {
    return [];
  }
}

export function writeGuestFavorites(items: FavoriteState[]) {
  localStorage.setItem(GUEST_FAVORITES_KEY, JSON.stringify(items));
}

export function clearGuestFavorites() {
  localStorage.removeItem(GUEST_FAVORITES_KEY);
}

export function mergeFavorites(account: FavoriteState[], guest: FavoriteState[]) {
  const seen = new Set(account.map((item) => item.productid));
  const merged = account.map((item) => ({ productid: item.productid }));
  for (const item of guest) {
    if (seen.has(item.productid)) continue;
    seen.add(item.productid);
    merged.push({ productid: item.productid });
  }
  return merged;
}

export function handleAddToFavorites(product: FavoriteState) {
  const auth = getAuth();
  return new Promise<void>((resolve, reject) => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      unsubscribe();
      try {
        if (user) {
          await handleFavoritesDebounced(user.uid, product);
        } else {
          const items = readGuestFavorites();
          const next = items.some((item) => item.productid === product.productid)
            ? items
            : [...items, product];
          writeGuestFavorites(next);
        }
        resolve();
      } catch (error) {
        reject(error);
      }
    }, reject);
  });
}

export function removeFavoriteItem(product: FavoriteState) {
  const auth = getAuth();
  return new Promise<void>((resolve, reject) => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      unsubscribe();
      try {
        if (user) {
          const favoriteRef = doc(db, "favorites", user.uid);
          const snapshot = await getDoc(favoriteRef);
          const items = snapshot.exists() && Array.isArray(snapshot.data().items)
            ? asFavorites(snapshot.data().items)
            : [];
          await setDoc(favoriteRef, {
            userId: user.uid,
            items: items.filter((item) => item.productid !== product.productid),
          });
        } else {
          const items = readGuestFavorites();
          writeGuestFavorites(items.filter((item) => item.productid !== product.productid));
        }
        resolve();
      } catch (error) {
        reject(error);
      }
    }, reject);
  });
}
