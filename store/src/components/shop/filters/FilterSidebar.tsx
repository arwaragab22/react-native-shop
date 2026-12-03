import { SlidersHorizontal } from "lucide-react";
import { useTranslation } from "react-i18next";
import CategoriesFilter from "./CategoriesFilter";
import ColorsFilter from "./ColorsFilter";
import {
  colorFilters,
  dressStyleFilters,
  sizeFilters,
} from "./data";
import DressStyleFilter from "./DressStyleFilter";
import PriceRangeFilter from "./PriceRangeFilter";
import SizesFilter from "./SizesFilter";

type FilterState = {
  category: string[];
  dressStyle: string[];
  color: string[];
  size: string[];
  price: number[];
};

type FilterSidebarProps = {
  className?: string;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  onApply: () => void;
  onReset: () => void;
};
function Divider() {
  return <div className="my-6 h-px w-full bg-black/10" aria-hidden />;
}

function FilterSidebar({
  className = "",
  filters,
  setFilters,
  onApply,
  onReset,
}: FilterSidebarProps) {
  const { t } = useTranslation();

  const applyFilters = () => {
  onApply();
}
function updateFilter(
  key: keyof FilterState,
  value: string | number | number[] | string[]
) {
  setFilters((prev) => {
    return {
      ...prev,
      [key]: Array.isArray(value)
        ? value
        : typeof value === "number"
          ? value
          : [...prev[key] as string[], value],
    };
  });
}
  return (
    <aside
      aria-label={t("filters.title")}
      className={`w-full rounded-[20px] border border-black/10 bg-white px-6 py-5 ${className}`}
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold leading-none text-black">{t("filters.title")}</h2>
        <SlidersHorizontal aria-hidden size={24} strokeWidth={1.5} />
      </div>

      <Divider />
      <CategoriesFilter title={t("filters.categories")} selected={filters.category} updateFilter={updateFilter} />
      <Divider />
      <PriceRangeFilter value={filters.price} updateFilter={updateFilter} />
      <Divider />
      <ColorsFilter   selectedColors={filters.color}  colors={colorFilters} updateFilter={updateFilter} />
      <Divider />
      <SizesFilter   selectedSizes={filters.size} sizes={sizeFilters} updateFilter={updateFilter}  />
      <Divider />
      <DressStyleFilter
        options={dressStyleFilters}
        selected={filters.dressStyle}
        updateFilter={updateFilter}
      />

      <div className="mt-6 flex flex-col gap-3">
        <button
          type="button"
          className="flex h-12 w-full items-center justify-center rounded-full bg-black text-sm font-medium text-white"
          onClick={() => applyFilters()}
        >
          {t("filters.apply")}
        </button>
        <button
          type="button"
          className="flex h-12 w-full items-center justify-center rounded-full border border-black/10 text-sm font-medium text-black"
          onClick={onReset}
        >
          {t("filters.reset")}
        </button>
      </div>
    </aside>
  );
}

export default FilterSidebar;
