import { db } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import type { FavoriteState } from "../favoritesSlice";

export function debaunce() {
  let timer: ReturnType<typeof setTimeout>;

  return function (id: string, product: FavoriteState) {
    clearTimeout(timer);
    return new Promise<void>((resolve, reject) => {
      timer = setTimeout(() => {
        saveFavorite(id, product).then(() => resolve()).catch(reject);
      }, 100);
    });
  };
}

async function saveFavorite(userId: string, product: FavoriteState) {
  const favoriteRef = doc(db, "favorites", userId);
  const snapshot = await getDoc(favoriteRef);
  const items = snapshot.exists() && Array.isArray(snapshot.data().items)
    ? snapshot.data().items as FavoriteState[]
    : [];
  const exists = items.some((item) => item.productid === product.productid);

  await setDoc(favoriteRef, {
    userId,
    items: exists ? items : [...items, product],
  });
}
