import { isLightSwatch } from "@/components/productDetails/productColors";
import { Check } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { ColorSwatch } from "./types";

type ColorsFilterProps = {
  title?: string;
  colors: readonly ColorSwatch[];
  className?: string;
  selectedColors: string[];
  updateFilter: (key: "color", value: string[]) => void;
};

function ColorsFilter({
  title,
  colors,
  className = "",
  selectedColors,
  updateFilter,
}: ColorsFilterProps) {
  const { t } = useTranslation();
  const heading = title ?? t("filters.colors");

  const handleColorClick = (colorValue: string) => {
    const updatedColors = selectedColors.includes(colorValue)
      ? selectedColors.filter((color) => color !== colorValue)
      : [...selectedColors, colorValue];
    updateFilter("color", updatedColors);
  };

  return (
    <section className={`flex flex-col gap-5 ${className}`} aria-label={heading}>
      <h3 className="text-xl font-bold leading-none text-black">{heading}</h3>

      <ul className="flex flex-wrap gap-x-[15px] gap-y-4">
        {colors.map((color) => {
          const isSelected = selectedColors.includes(color.value);

          return (
            <li key={color.id}>
              <button
                type="button"
                onClick={() => handleColorClick(color.value)}
                aria-label={t(`filters.options.${color.label}`, { defaultValue: color.label })}
                aria-pressed={isSelected}
                className={`flex size-[37px] items-center justify-center rounded-full transition-all ${
                  isSelected
                    ? "border-2 border-blue-600"
                    : color.bordered
                      ? "border border-black/20"
                      : "border border-transparent"
                }`}
                style={{ backgroundColor: color.swatch }}
              >
                {isSelected && (
                  <Check
                    aria-hidden="true"
                    size={16}
                    strokeWidth={2.75}
                    className={isLightSwatch(color.swatch) ? "text-black" : "text-white"}
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default ColorsFilter;
