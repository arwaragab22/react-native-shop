import { db } from "@/lib/firebase";
import { useQuery } from "@tanstack/react-query";
import { collection, getDocs, query, Timestamp, where } from "firebase/firestore";

export type ProductReviewItem = {
  id: string;
  displayName: string;
  rating: number;
  review: string;
  createdAt: string | null;
  avatarUrl: string;
};

function avatarUrl(data: Record<string, unknown>) {
  for (const key of ["avatarUrl", "imageUrl", "photoURL", "photoUrl"]) {
    const value = data[key];
    if (typeof value === "string" && value.trim()) return value;
  }
  return "";
}

function toDateString(value: unknown) {
  if (value instanceof Timestamp) return value.toDate().toISOString();
  if (typeof value === "string" && value) return value;
  return null;
}

async function getProductReviews(productId: string): Promise<ProductReviewItem[]> {
  const reviewsQuery = query(collection(db, "reviews"), where("productId", "==", productId));
  const snapshot = await getDocs(reviewsQuery);

  const reviews = snapshot.docs.map((reviewDoc) => {
    const data = reviewDoc.data();
    return {
      id: reviewDoc.id,
      displayName: typeof data.displayName === "string" ? data.displayName : "",
      rating: typeof data.rating === "number" ? data.rating : 0,
      review: typeof data.review === "string" ? data.review : "",
      createdAt: toDateString(data.createdAt),
      avatarUrl: avatarUrl(data),
    };
  });

  return reviews.sort((a, b) => {
    const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return bTime - aTime;
  });
}

export function useProductReviews(productId: string | undefined) {
  return useQuery({
    queryKey: ["reviews", productId],
    queryFn: () => getProductReviews(productId as string),
    enabled: !!productId,
  });
}
