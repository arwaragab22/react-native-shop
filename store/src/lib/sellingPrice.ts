export type PricedProduct = {
  price?: number | null;
  isOnSale?: boolean;
  discountPrice?: number | null;
};

function finiteNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

export function hasValidDiscount(product: PricedProduct) {
  const discount = finiteNumber(product.discountPrice);
  return product.isOnSale === true && discount !== null && discount > 0;
}

export function sellingPrice(product: PricedProduct): number | null {
  if (hasValidDiscount(product)) return finiteNumber(product.discountPrice);
  return finiteNumber(product.price);
}

export function priceInRange(product: PricedProduct, min: number, max: number) {
  const price = sellingPrice(product);
  if (price === null) return false;
  const low = Math.min(min, max);
  const high = Math.max(min, max);
  return price >= low && price <= high;
}
