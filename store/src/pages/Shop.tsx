import useInfiniteProducts, {
  isUnsupportedFilterCombination,
  UnsupportedFilterCombinationError,
} from "@/components/products/hooks/useInfiniteProducts";
import ProductCard from "@/components/products/ProductCard";
import ProductSkeletonGrid from "@/components/products/ProductSkeleton";
import FilterSidebar from "@/components/shop/filters/FilterSidebar";
import {
  PRICE_MAX,
  PRICE_MIN,
  categoryQueryValue,
  colorQueryValue,
  isFullPriceRange,
  sizeQueryValue,
} from "@/components/shop/filters/data";
import Button from "@/components/ui/Button";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router";

const productGridClassName =
  "grid w-full grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 xl:grid-cols-3";

type FilterState = {
  category: string[];
  dressStyle: string[];
  color: string[];
  size: string[];
  price: number[];
};

function dressStyleSelection(value: string) {
  const trimmed = value.trim();
  return trimmed === "Sport" ? "Gym" : trimmed;
}

function readList(value: string | null, mapValue: (item: string) => string = (item) => item) {
  if (!value) return [];
  return value.split(",").map((item) => mapValue(item.trim())).filter(Boolean);
}

function readPrice(value: string | null) {
  if (!value) return [PRICE_MIN, PRICE_MAX];
  const [min, max] = value.split(",").map(Number);
  if (!Number.isFinite(min) || !Number.isFinite(max)) return [PRICE_MIN, PRICE_MAX];
  const low = Math.min(Math.max(Math.min(min, max), PRICE_MIN), PRICE_MAX);
  const high = Math.min(Math.max(Math.max(min, max), PRICE_MIN), PRICE_MAX);
  return [low, high];
}

function filtersFromParams(params: URLSearchParams): FilterState {
  return {
    category: readList(params.get("category"), categoryQueryValue),
    dressStyle: readList(params.get("dressStyle"), dressStyleSelection),
    color: readList(params.get("color"), colorQueryValue),
    size: readList(params.get("size"), sizeQueryValue),
    price: readPrice(params.get("price")),
  };
}

function isUnsupported(error: unknown) {
  return error instanceof UnsupportedFilterCombinationError
    || (error instanceof Error && error.message === "UNSUPPORTED_FILTERS");
}

function Shop() {
  const { t } = useTranslation();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [params, setParams] = useSearchParams();
  const paramsKey = params.toString();
  const [filters, setFilters] = useState<FilterState>(() => filtersFromParams(params));

  useEffect(() => {
    setFilters(filtersFromParams(new URLSearchParams(paramsKey)));
  }, [paramsKey]);

  const dressStyles = readList(params.get("dressStyle"));
  const hasSearch = Boolean(params.get("q")?.trim());
  const hasFilters = Boolean(
    params.get("category") || params.get("dressStyle") || params.get("color") || params.get("size") || params.get("price"),
  );
  const queryFilters = {
    dressStyle: dressStyles,
    category: readList(params.get("category"), categoryQueryValue),
    color: readList(params.get("color"), colorQueryValue),
    size: readList(params.get("size"), sizeQueryValue),
    price: params.get("price") ? readPrice(params.get("price")) : undefined,
    ProductName: params.get("q"),
    limit: 12,
  };
  const {
    data,
    isPending,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    error,
  } = useInfiniteProducts(queryFilters);
  const products = data?.pages.flatMap((page) => page.data) ?? [];
  const unsupported = isUnsupportedFilterCombination(queryFilters);

  function handleApply() {
    const next = new URLSearchParams();
    if (filters.category.length) next.set("category", filters.category.join(","));
    if (filters.dressStyle.length) next.set("dressStyle", filters.dressStyle.join(","));
    if (filters.color.length) next.set("color", filters.color.join(","));
    if (filters.size.length) next.set("size", filters.size.join(","));
    if (!isFullPriceRange(filters.price)) next.set("price", filters.price.join(","));
    const search = params.get("q")?.trim();
    if (search) next.set("q", search);
    setParams(next);
    setFiltersOpen(false);
  }

  function handleReset() {
    const next = new URLSearchParams();
    const search = params.get("q")?.trim();
    if (search) next.set("q", search);
    setParams(next);
    setFiltersOpen(false);
  }

  const title = dressStyles.length
    ? dressStyles.map((style) => {
        const label = dressStyleSelection(style);
        return t(`filters.options.${label}`, { defaultValue: label });
      }).join(", ")
    : t("shop.title");
  const emptyText = hasSearch && hasFilters
    ? t("shop.emptyBoth")
    : hasSearch
      ? t("shop.emptySearch")
      : t("shop.empty");

  return (
    <section className="min-h-full bg-white">
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-start gap-5 px-4 py-8 lg:grid-cols-[295px_minmax(0,1fr)] lg:grid-rows-[min-content_minmax(0,1fr)] lg:gap-x-5 lg:gap-y-6 xl:px-0">
        <div className="flex items-center justify-between gap-4 lg:col-start-2">
          <h1 className="font-display text-[32px] font-bold uppercase leading-none text-black sm:text-5xl">
            {title}
          </h1>
          <button
            type="button"
            aria-expanded={filtersOpen}
            onClick={() => setFiltersOpen((open) => !open)}
            className="h-11 shrink-0 rounded-full border border-black/10 px-5 text-sm font-medium lg:hidden"
          >
            {filtersOpen ? t("shop.hideFilters") : t("shop.showFilters")}
          </button>
        </div>

        <FilterSidebar
          filters={filters}
          onApply={handleApply}
          onReset={handleReset}
          setFilters={setFilters}
          className={`${filtersOpen ? "block" : "hidden"} lg:sticky lg:top-6 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:block lg:self-start`}
        />

        <div className="min-w-0 lg:col-start-2">
          {unsupported ? (
            <p className="py-16 text-center text-base text-black/60">
              {t("shop.unsupported")}
            </p>
          ) : isPending ? (
            <ProductSkeletonGrid className={productGridClassName} />
          ) : isUnsupported(error) ? (
            <p className="py-16 text-center text-base text-black/60">
              {t("shop.unsupported")}
            </p>
          ) : error ? (
            <p className="py-16 text-center text-base text-red-600">
              {t("shop.error")}
            </p>
          ) : products.length > 0 ? (
            <div className={productGridClassName}>
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="py-16 text-center text-base text-black/60">
              {emptyText}
            </p>
          )}

          {!unsupported && hasNextPage ? (
            <div className="flex justify-center pb-16 pt-10">
              <Button
                type="button"
                size="md"
                variant="outlined"
                className="w-fit min-w-36"
                loading={isFetchingNextPage ? "pending" : "idle"}
                loadingText={t("shop.loading")}
                onClick={() => fetchNextPage()}
              >
                {t("shop.loadMore")}
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default Shop;
