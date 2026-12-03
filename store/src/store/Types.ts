export type User = {
  id?: number;
  name: string;
  email: string;
  password: string;
}
export type AuthUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL?: string | null;
};
export type loadingState = 'idle' | 'pending' | 'succeeded' | 'failed';
 
export type Loginuser = {
  email: string,
  password: string,
}
export type cateogry = {
    id: string;
  name: string;
  slug: string;
  imageUrl: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  brand: string;
  price: number;
  rating: number;
  category: string;
  dressStyle: string;
  size: string[];
  color: string[];
  isNewArrival: boolean;
  isOnSale: boolean;
  imageUrl: string;
  createdAt: string;
  discountPercentage?: number;
  discountPrice?: number;
};