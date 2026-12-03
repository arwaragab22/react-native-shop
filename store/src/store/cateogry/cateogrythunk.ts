import { db } from '@/lib/firebase';
import { createAsyncThunk } from '@reduxjs/toolkit'
import { collection, getDocs, getDocsFromServer } from "firebase/firestore";
import type { cateogry } from '../Types';

export const fetchCateogies  = createAsyncThunk(
  'categories/fetchCategories',
async (): Promise <cateogry[]>=> {
  const categoriesQuery = collection(db, "categories");
  const querySnapshot = await getDocsFromServer(categoriesQuery).catch(() => getDocs(categoriesQuery));
  
  const categoryItems = querySnapshot.docs.map((doc) => { return {
id: doc.id,
    ...doc.data() as Omit<cateogry,"id">,
  }});
  
  return categoryItems ;
}

    

)
