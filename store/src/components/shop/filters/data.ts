import { isLightSwatch, productColorHex } from "../../productDetails/productColors";
import type { ColorSwatch, FilterOption, PriceRange, SizeOption } from "./types";

export const PRICE_MIN = 0;
export const PRICE_MAX = 500;
export const PRICE_STEP = 5;

export const categoryFilters: FilterOption[] = [
  { id: "t-shirts", label: "T-shirts" },
  { id: "shorts", label: "Shorts" },
  { id: "shirts", label: "Shirts" },
  { id: "hoodie", label: "Hoodie" },
  { id: "jeans", label: "Jeans" },
];

export const dressStyleFilters: FilterOption[] = [
  { id: "casual", label: "Casual" },
  { id: "formal", label: "Formal" },
  { id: "party", label: "Party" },
  { id: "gym", label: "Gym" },
];

export const priceRangeFilter: PriceRange = {
  minLabel: "$0",
  maxLabel: "$500",
  min: PRICE_MIN,
  max: PRICE_MAX,
};

const catalogColorNames = [
  "Black",
  "Black Band",
  "Blue",
  "Blue Check",
  "Blush",
  "Brown",
  "Burgundy",
  "Butter",
  "Camel",
  "Canvas",
  "Chalk",
  "Champagne",
  "Charcoal",
  "Check",
  "Chestnut",
  "Chocolate",
  "Clay",
  "Cobalt",
  "Cocoa",
  "Cream",
  "Dark Indigo",
  "Ecru",
  "Emerald",
  "Faded Black",
  "Floral",
  "Forest",
  "Gold",
  "Graphite",
  "Green",
  "Greige",
  "Grey",
  "Grey Check",
  "Heather",
  "Heather Grey",
  "Honey",
  "Indigo",
  "Ink",
  "Ivory",
  "Khaki",
  "Light Blue",
  "Mid Blue",
  "Midnight",
  "Mocha",
  "Moss",
  "Natural",
  "Navy",
  "Nude",
  "Oat",
  "Olive",
  "Pale Blue",
  "Powder",
  "Print",
  "Red",
  "Rinse",
  "Rust",
  "Sage",
  "Sand",
  "Seafoam",
  "Signal Red",
  "Silver",
  "Sky",
  "Slate",
  "Stone",
  "Stripe",
  "Tan",
  "Taupe",
  "Terracotta",
  "Tobacco",
  "Tortoise",
  "Vintage Blue",
  "Washed Black",
  "White",
] as const;

export const colorFilters: ColorSwatch[] = catalogColorNames.map((name) => {
  const swatch = productColorHex(name);
  return {
    id: name.toLowerCase().replace(/\s+/g, "-"),
    label: name,
    value: name,
    swatch,
    bordered: isLightSwatch(swatch) || undefined,
  };
});

export const sizeFilters: SizeOption[] = [
  { id: "xs", label: "X-Small", value: "XS" },
  { id: "s", label: "Small", value: "S" },
  { id: "m", label: "Medium", value: "M" },
  { id: "l", label: "Large", value: "L" },
  { id: "xl", label: "X-Large", value: "XL" },
  ...["26", "28", "30", "32", "34", "36"].map((value) => ({ id: `denim-${value}`, label: value, value })),
  ...["6", "7", "8", "9", "10", "11"].map((value) => ({ id: `shoe-${value}`, label: value, value })),
  { id: "one-size", label: "One Size", value: "One Size" },
];

const legacyColorSwatches: Record<string, string> = {
  "#00c12b": "Green",
  "#f50606": "Red",
  "#f5dd06": "Yellow",
  "#f57906": "Orange",
  "#06caf5": "Cyan",
  "#063af5": "Blue",
  "#7d06f5": "Purple",
  "#f506a4": "Pink",
  "#ffffff": "White",
  "#000000": "Black",
  "#e10600": "Red",
};

export function normalizeColorKey(value: string) {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

const colorByKey = new Map(colorFilters.map((color) => [normalizeColorKey(color.value), color.value]));

const sizeByLabel = Object.fromEntries(
  sizeFilters.map((size) => [size.label.toLowerCase(), size.value]),
);

export function categoryQueryValue(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, "-");
}

export function colorQueryValue(value: string) {
  const key = normalizeColorKey(value);
  return colorByKey.get(key) ?? legacyColorSwatches[key] ?? value.trim().replace(/\s+/g, " ");
}

export function colorsMatch(stored: string, wanted: string) {
  return normalizeColorKey(colorQueryValue(stored)) === normalizeColorKey(colorQueryValue(wanted));
}

export function sizeQueryValue(value: string) {
  const trimmed = value.trim();
  return sizeByLabel[trimmed.toLowerCase()] ?? trimmed;
}

export function isFullPriceRange(price: number[]) {
  return price.length === 2 && price[0] === PRICE_MIN && price[1] === PRICE_MAX;
}
