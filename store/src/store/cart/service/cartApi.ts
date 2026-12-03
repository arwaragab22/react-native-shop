import { beginCartMutation } from "@/features/cart/hook/useSyncCart";
import { db } from "@/lib/firebase";
import { doc, deleteDoc } from "firebase/firestore";

export const removeCartFromFirebase = async (userId: string) => {
  try {
    console.log("Deleting cart for user:", userId);

    await deleteDoc(doc(db, "carts", userId));

    console.log("Cart deleted successfully");

    return true;
  } catch (error) {
    console.error("Failed to remove cart from Firebase:", error);
    throw error;
  }
};

export async function clearSavedCart(userId?: string) {
  beginCartMutation();
  localStorage.removeItem("Cart");
  if (!userId) return;
  await removeCartFromFirebase(userId);
}