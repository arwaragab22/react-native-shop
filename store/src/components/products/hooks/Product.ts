import { db } from '@/lib/firebase';
import type { Product } from '@/store/Types';
import { useQuery } from '@tanstack/react-query';
import { collection, getDocs, limit, orderBy, query, QueryConstraint, where } from 'firebase/firestore';
 export type ProductsParams = {
  limit?: number;
  sort?: 'newest';
   onSale?: boolean;
  dressStyle?: string;
  lastvisible?:null
};
 async function getProducts  (params:ProductsParams={}) {
 const constraints: QueryConstraint[] = [];
  if (params.dressStyle) constraints.push(where("dressStyle", "==", params.dressStyle));
  if (params.onSale) constraints.push(where("onSale", "==", true));
  if (params.sort === "newest") constraints.push(orderBy("createdAt", "desc"));
  if (params.limit) constraints.push(limit(params.limit));

   try {
    
    const q = query(collection(db, "products"), ...constraints);
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<Product, "id">),
    }));
  } catch (error) {
    console.error(error);
    throw error;
  }

}
export default function useProducts(params :ProductsParams) {
return   useQuery({ queryKey: ['products',params], queryFn:()=> getProducts (params)})

}
