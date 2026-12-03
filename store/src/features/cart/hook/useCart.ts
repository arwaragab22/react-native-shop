import { db } from "@/lib/firebase";
import { useQuery } from "@tanstack/react-query";
import { collection, documentId, getDocs, query, where } from "firebase/firestore";


async function getCartItems(ids: string[]) {
  const q = query(collection(db, "products"), where(documentId(), 'in', ids));
  const snapshot = await getDocs(q);
  console.log(snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })));
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}
export function useCart(ids:string[]) {
    return useQuery({ queryKey: ['cart',ids], queryFn:()=> getCartItems (ids),enabled:ids.length>0})
}