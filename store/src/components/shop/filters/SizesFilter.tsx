
import { useTranslation } from "react-i18next";
import type { SizeOption } from "./types";

type SizesFilterProps = {
  title?: string;
  sizes: readonly SizeOption[];
  className?: string;
  selectedSizes: string[];
  updateFilter: (key: "size", value: string[]) => void;
};

function SizesFilter({
  title,
  sizes,
  className = "",
  selectedSizes,
  updateFilter,
}: SizesFilterProps) {
  const { t } = useTranslation();
  const heading = title ?? t("filters.size");

  const handleSizeClick = (sizeValue: string) => {
    const updatedSizes = selectedSizes.includes(sizeValue)
      ? selectedSizes.filter((size) => size !== sizeValue)
      : [...selectedSizes, sizeValue];

    updateFilter("size", updatedSizes);
  };

  return (
    <section
      className={`flex flex-col gap-5 ${className}`}
      aria-label={heading}
    >
      <h3 className="text-xl font-bold leading-none text-black">
        {heading}
      </h3>

      <ul className="flex flex-wrap gap-2">
        {sizes.map((size) => {
          const isSelected = selectedSizes.includes(size.value);

          return (
            <li key={size.id}>
              <button
                type="button"
                onClick={() => handleSizeClick(size.value)}
                aria-pressed={isSelected}
                className={`inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm leading-none transition-colors ${
                  isSelected
                    ? "bg-black text-white"
                    : "bg-[#F0F0F0] text-black/60"
                }`}
              >
                {t(`filters.options.${size.label}`, { defaultValue: size.label })}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default SizesFilter;
