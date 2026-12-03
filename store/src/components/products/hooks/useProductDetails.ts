import { db } from "@/lib/firebase";
import type { Product } from "@/store/Types";
import { useQuery } from "@tanstack/react-query";
import { doc, getDoc } from "firebase/firestore";

export type ProductReview = {
  id?: string;
  name?: string;
  author?: string;
  rating?: number;
  comment?: string;
  createdAt?: string;
  verified?: boolean;
};

export type ProductDetailsData = Product & {
  images?: string[];
  reviews?: ProductReview[];
  reviewCount?: number;
};

export function productImageList(product: Pick<ProductDetailsData, "imageUrl" | "images">) {
  const urls = [product.imageUrl, ...(product.images ?? [])];
  return [...new Set(urls.filter((url) => typeof url === "string" && url.length > 0))];
}

export async function getproduct(id: string | undefined): Promise<ProductDetailsData> {
  if (!id) {
    throw new Error("Product ID is required");
  }

  const docSnap = await getDoc(doc(db, "products", id));
  if (!docSnap.exists()) {
    throw new Error("Product not found");
  }

  return {
    ...(docSnap.data() as Omit<ProductDetailsData, "id">),
    id: docSnap.id,
  };
}

export function useProductDetails(id: string | undefined) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => getproduct(id),
    enabled: !!id,
  });
}
