import { colorsMatch, colorQueryValue } from "@/components/shop/filters/data";
import { db } from "@/lib/firebase";
import { priceInRange } from "@/lib/sellingPrice";
import type { Product } from "@/store/Types";
import { useInfiniteQuery } from "@tanstack/react-query";
import {
  collection,
  documentId,
  getDocs,
  limit,
  orderBy,
  query,
  QueryConstraint,
  QueryDocumentSnapshot,
  startAfter,
  where,
  type DocumentData,
} from "firebase/firestore";

const PAGE_SIZE = 10;
const FETCH_BATCH = 100;
const MAX_DISJUNCTIONS = 30;

export class UnsupportedFilterCombinationError extends Error {
  constructor() {
    super("UNSUPPORTED_FILTERS");
    this.name = "UnsupportedFilterCombinationError";
  }
}

export type ProductsParams = {
  limit?: number;
  sort?: "newest";
  onSale?: boolean;
  dressStyle?: string[];
  ProductName?: string | null;
  category?: string[];
  color?: string[];
  size?: string[];
  price?: number[];
};

type PageCursor = QueryDocumentSnapshot<DocumentData> | number | null;

type PlannedFilters = {
  category: string[];
  dressStyle: string[];
  color: string[];
  size: string[];
  price?: [number, number];
  search: string;
  onSale: boolean;
  sort?: "newest";
  firestoreArray: "color" | "size" | null;
};

function clean(values: string[] | undefined) {
  return (values ?? []).map((value) => value.trim()).filter(Boolean);
}

function toQueryDressStyles(styles: string[]) {
  return [...new Set(styles.map((style) => (style === "Gym" ? "Sport" : style)))];
}

function priceRange(price: number[] | undefined): [number, number] | undefined {
  if (price?.length !== 2) return undefined;
  const [min, max] = price;
  if (!Number.isFinite(min) || !Number.isFinite(max)) return undefined;
  return [Math.min(min, max), Math.max(min, max)];
}

function disjunctionCount(lengths: number[]) {
  const factors = lengths.filter((length) => length > 0);
  if (!factors.length) return 1;
  return factors.reduce((product, length) => product * length, 1);
}

function planFilters(params: ProductsParams): PlannedFilters {
  const category = clean(params.category);
  const dressStyle = toQueryDressStyles(clean(params.dressStyle));
  const color = [...new Set(clean(params.color).map((value) => colorQueryValue(value)))];
  const size = clean(params.size);

  let firestoreArray: "color" | "size" | null = null;
  if (color.length && size.length) {
    firestoreArray = color.length <= size.length ? "color" : "size";
  } else if (color.length) {
    firestoreArray = "color";
  } else if (size.length) {
    firestoreArray = "size";
  }

  return {
    category,
    dressStyle,
    color,
    size,
    price: priceRange(params.price),
    search: params.ProductName?.trim().toLowerCase() ?? "",
    onSale: Boolean(params.onSale),
    sort: params.sort,
    firestoreArray,
  };
}

export function isUnsupportedFilterCombination(params: ProductsParams) {
  try {
    planFilters(params);
    return false;
  } catch (error) {
    return error instanceof UnsupportedFilterCombinationError;
  }
}

function serverFamilyCount(filters: PlannedFilters) {
  return [
    filters.onSale,
    filters.category.length > 0,
    filters.dressStyle.length > 0,
    filters.firestoreArray !== null,
    Boolean(filters.price),
    filters.sort === "newest",
  ].filter(Boolean).length;
}

function needsClientPage(filters: PlannedFilters) {
  const serverCount = disjunctionCount([
    filters.category.length,
    filters.dressStyle.length,
    filters.firestoreArray === "color" ? filters.color.length : 0,
    filters.firestoreArray === "size" ? filters.size.length : 0,
  ]);
  const oneListTooLarge = [filters.category, filters.dressStyle, filters.color, filters.size]
    .some((values) => values.length > MAX_DISJUNCTIONS);

  return Boolean(filters.search)
    || Boolean(filters.price)
    || (filters.color.length > 0 && filters.size.length > 0)
    || serverFamilyCount(filters) > 1
    || serverCount > MAX_DISJUNCTIONS
    || oneListTooLarge;
}

function toProduct(doc: QueryDocumentSnapshot<DocumentData>): Product {
  return { id: doc.id, ...(doc.data() as Omit<Product, "id">) };
}

function textList(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

function matchesAll(product: Product, filters: PlannedFilters) {
  if (filters.category.length && !filters.category.includes(product.category)) return false;
  if (filters.dressStyle.length && !filters.dressStyle.includes(product.dressStyle)) return false;
  if (filters.color.length && !textList(product.color).some((color) => filters.color.some((wanted) => colorsMatch(color, wanted)))) return false;
  if (filters.size.length && !textList(product.size).some((size) => filters.size.includes(size))) return false;
  if (filters.price && !priceInRange(product, filters.price[0], filters.price[1])) return false;
  if (filters.onSale && !product.isOnSale) return false;
  if (filters.search && !product.name?.toLowerCase().includes(filters.search)) return false;
  return true;
}

function compareProducts(filters: PlannedFilters) {
  if (filters.sort === "newest") {
    return (left: Product, right: Product) => String(right.createdAt).localeCompare(String(left.createdAt));
  }
  return (left: Product, right: Product) => String(left.name).localeCompare(String(right.name));
}

function firestoreConstraints(filters: PlannedFilters) {
  const constraints: QueryConstraint[] = [];
  if (filters.onSale) constraints.push(where("isOnSale", "==", true));
  if (filters.category.length) constraints.push(where("category", "in", filters.category));
  if (filters.dressStyle.length) constraints.push(where("dressStyle", "in", filters.dressStyle));
  if (filters.firestoreArray === "color") constraints.push(where("color", "array-contains-any", filters.color));
  if (filters.firestoreArray === "size") constraints.push(where("size", "array-contains-any", filters.size));
  if (filters.sort === "newest") {
    constraints.push(orderBy("createdAt", "desc"));
  }
  return constraints;
}

function errorText(error: unknown) {
  if (error instanceof Error) {
    const code = "code" in error ? String(error.code) : "";
    return `${code} ${error.message}`;
  }
  return String(error);
}

function isDisjunctionError(error: unknown) {
  return /disjunction|ARRAY_CONTAINS|too many/i.test(errorText(error));
}

async function fetchAllProducts() {
  const products: Product[] = [];
  let cursor: QueryDocumentSnapshot<DocumentData> | null = null;

  for (;;) {
    const constraints: QueryConstraint[] = [orderBy(documentId())];
    if (cursor) constraints.push(startAfter(cursor));
    constraints.push(limit(FETCH_BATCH));
    const snapshot = await getDocs(query(collection(db, "products"), ...constraints));
    products.push(...snapshot.docs.map(toProduct));
    if (snapshot.docs.length < FETCH_BATCH) break;
    cursor = snapshot.docs[snapshot.docs.length - 1] ?? null;
    if (!cursor) break;
  }

  return products;
}

async function getProducts(pageParam: PageCursor, params: ProductsParams) {
  const pageSize = params.limit ?? PAGE_SIZE;
  const filters = planFilters(params);

  if (needsClientPage(filters) || typeof pageParam === "number") {
    const all = (await fetchAllProducts())
      .filter((product) => matchesAll(product, filters))
      .sort(compareProducts(filters));
    const offset = typeof pageParam === "number" ? pageParam : 0;
    const data = all.slice(offset, offset + pageSize);
    const next = offset + pageSize;
    return { data, nextCursor: next < all.length ? next : undefined };
  }

  try {
    const constraints = firestoreConstraints(filters);
    if (pageParam) constraints.push(startAfter(pageParam));
    constraints.push(limit(pageSize));
    const snapshot = await getDocs(query(collection(db, "products"), ...constraints));
    const data = snapshot.docs.map(toProduct);
    const last = snapshot.docs[snapshot.docs.length - 1];
    return {
      data,
      nextCursor: data.length < pageSize || !last ? undefined : last,
    };
  } catch (error) {
    if (isDisjunctionError(error)) throw new UnsupportedFilterCombinationError();
    throw error;
  }
}

export default function useInfiniteProducts(params: ProductsParams) {
  const pageSize = params.limit ?? PAGE_SIZE;

  return useInfiniteQuery({
    queryKey: ["products", "infinite", params],
    queryFn: ({ pageParam }) => getProducts(pageParam, params),
    initialPageParam: null as PageCursor,
    enabled: !isUnsupportedFilterCombination(params),
    getNextPageParam: (lastPage) =>
      lastPage.data.length < pageSize ? undefined : lastPage.nextCursor,
    retry: (failureCount, error) => {
      if (error instanceof UnsupportedFilterCombinationError) return false;
      return failureCount < 3;
    },
  });
}
