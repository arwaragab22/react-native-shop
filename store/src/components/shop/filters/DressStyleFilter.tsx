
import { Check } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { FilterOption } from "./types";

type DressStyleFilterProps = {
  title?: string;
  options: readonly FilterOption[];
  selected: readonly string[];
  className?: string;
  updateFilter: (key: "dressStyle", value: string[]) => void;
};

function DressStyleFilter({
  title,
  options,
  selected,
  className = "",
  updateFilter,
}: DressStyleFilterProps) {
  const { t } = useTranslation();
  const heading = title ?? t("filters.dressStyle");

  const handleStyleChange = (style: string) => {
    const updatedStyles = selected.includes(style)
      ? selected.filter((item) => item !== style)
      : [...selected, style];

    updateFilter("dressStyle", updatedStyles);
  };

  return (
    <section
      className={`flex flex-col gap-5 ${className}`}
      aria-label={heading}
    >
      <h3 className="text-xl font-bold leading-none text-black">
        {heading}
      </h3>

      <ul className="flex flex-col gap-5">
        {options.map((option) => {
          const checked = selected.includes(option.label);

          return (
            <li key={option.id}>
              <label className="flex cursor-pointer items-center gap-3 text-base leading-none text-black/60">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={checked}
                  onChange={() => handleStyleChange(option.label)}
                />

                <span
                  aria-hidden
                  className={`flex size-5 shrink-0 items-center justify-center rounded-[5px] border peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-black ${
                    checked
                      ? "border-black bg-black text-white"
                      : "border-black/20 bg-white"
                  }`}
                >
                  {checked && (
                    <Check size={14} strokeWidth={2.75} />
                  )}
                </span>

                <span className={checked ? "text-black" : undefined}>
                  {t(`filters.options.${option.label}`, { defaultValue: option.label })}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default DressStyleFilter;
