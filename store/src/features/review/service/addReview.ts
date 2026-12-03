import { db } from "@/lib/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

type ReviewData = {
  productId: string;
  uid: string;
  rating: number;
    review: string;
  displayName: string | null
};

export async function addReview(data: ReviewData) {
 const docRef = await addDoc(collection(db, "reviews"), {
    ...data,
    createdAt: serverTimestamp(),
  });

  return docRef.id;
    
}