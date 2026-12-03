export type FilterOption = {
  id: string;
  label: string;
};

export type ColorSwatch = {
  id: string;
  label: string;
  value: string;
  swatch: string;
  selected?: boolean;
  bordered?: boolean;
};

export type SizeOption = {
  id: string;
  label: string;
  value: string;
  selected?: boolean;
};

export type PriceRange = {
  minLabel: string;
  maxLabel: string;
  min: number;
  max: number;
};
