import { db } from "@/lib/firebase";
import { useQuery } from "@tanstack/react-query";
import { collection, getDocs } from "firebase/firestore";

export type Testimonial = {
  id: string;
  name: string;
  text: string;
  rating: number;
  verified: boolean;
  order: number;
  imageUrl: string;
};

async function getTestimonials(): Promise<Testimonial[]> {
  const snapshot = await getDocs(collection(db, "testimonials"));

  const testimonials = snapshot.docs.map((item) => {
    const data = item.data();
    return {
      id: item.id,
      name: typeof data.name === "string" ? data.name : "",
      text: typeof data.text === "string" ? data.text : "",
      rating: typeof data.rating === "number" ? data.rating : 0,
      verified: data.verified === true,
      order: typeof data.order === "number" ? data.order : 0,
      imageUrl: typeof data.imageUrl === "string" ? data.imageUrl.trim() : "",
    };
  });

  return testimonials.sort((a, b) => a.order - b.order);
}

export function useTestimonials() {
  return useQuery({
    queryKey: ["testimonials"],
    queryFn: getTestimonials,
  });
}
