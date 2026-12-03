import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";

export async function getFavoritesdata(user: { uid: string }) {
  const favoriteRef = doc(db, "favorites", user.uid);
  const snapshot = await getDoc(favoriteRef);

  if (!snapshot.exists()) return [];

  return snapshot.data().items ?? [];
}
