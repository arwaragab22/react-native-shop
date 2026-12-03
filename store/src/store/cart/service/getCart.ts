
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import type { AuthUser } from "@/store/Types";

export async function getCartdata(user: AuthUser) {
    const cartRef = doc(db, "carts", user.uid);

    const snapshot = await getDoc(cartRef);

    if (!snapshot.exists()) return [];

    return snapshot.data().items ?? [];

}