import { Slider } from "@/components/ui/slider";
import { useTranslation } from "react-i18next";
import { formatPrice } from "@/lib/format";
import { PRICE_MAX, PRICE_MIN, PRICE_STEP } from "./data";

type PriceRangeFilterProps = {
  title?: string;
  className?: string;
  value: number[];
  updateFilter: (key: "price", value: number[]) => void;
};

function PriceRangeFilter({
  title,
  className = "",
  value,
  updateFilter,
}: PriceRangeFilterProps) {
  const { t } = useTranslation();
  const heading = title ?? t("filters.price");
  const [min = PRICE_MIN, max = PRICE_MAX] = value;

  return (
    <section className={className} aria-label={heading}>
      <h3 className="text-xl font-bold leading-none text-black">{heading}</h3>

      <div className="mt-5">
        <div className="mx-auto grid w-full max-w-xs gap-4">
          <div className="flex items-center justify-between gap-4 text-sm font-medium text-black">
            <span className="shrink-0 whitespace-nowrap tabular-nums">{formatPrice(min)}</span>
            <span className="shrink-0 whitespace-nowrap text-end tabular-nums">{formatPrice(max)}</span>
          </div>
          <Slider
            id="price-range"
            value={[min, max]}
            onValueChange={(next) => {
              if (Array.isArray(next) && next.length === 2) updateFilter("price", [...next]);
            }}
            min={PRICE_MIN}
            max={PRICE_MAX}
            step={PRICE_STEP}
          />
        </div>
      </div>
    </section>
  );
}

export default PriceRangeFilter;
