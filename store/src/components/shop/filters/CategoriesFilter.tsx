
import { Check } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { fetchCateogies } from "@/store/cateogry/cateogrythunk";
import { categoryQueryValue } from "./data";

type CategoriesFilterProps = {
  title?: string;
  selected: readonly string[];
  className?: string;
  updateFilter: (key: "category", value: string[]) => void;
};

function CategoriesFilter({
  title,
  selected,
  className = "",
  updateFilter,
}: CategoriesFilterProps) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { cateogry, loading, error } = useAppSelector(
    (state) => state.cateogry
  );

  const categories = cateogry ?? [];

  const isLoading =
    categories.length === 0 && (loading === "idle" || loading === "pending");

  const isError = categories.length === 0 && loading === "failed";

  const handleCategoryChange = (categorySlug: string) => {
    const updatedCategories = selected.includes(categorySlug)
      ? selected.filter((item) => item !== categorySlug)
      : [...selected, categorySlug];

    updateFilter("category", updatedCategories);
  };

  return (
    <section
      className={`flex flex-col gap-5 ${className}`}
      aria-label={title ?? t("filters.categories")}
    >
      {title ? (
        <h3 className="text-xl font-bold leading-none text-black">
          {title}
        </h3>
      ) : null}

      <div className="max-h-[300px] overflow-y-auto overscroll-contain pe-1 [scrollbar-width:thin] [scrollbar-color:rgb(0_0_0/0.22)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-black/20 [&_ul]:overflow-hidden">

        {isLoading && (
          <p className="text-base leading-none text-black/60">
            {t("filters.loadingCategories")}
          </p>
        )}

        {isError && (
          <div className="flex flex-col items-start gap-3" role="alert">
            <p className="text-sm text-black/70">
              {t("filters.categoriesError")}
            </p>

            {error && (
              <p className="text-xs text-black/40">{error}</p>
            )}

            <button
              type="button"
              className="rounded-full bg-black px-4 py-2 text-sm font-medium text-white"
              onClick={() => dispatch(fetchCateogies())}
            >
              {t("filters.tryAgain")}
            </button>
          </div>
        )}

        {!isLoading && !isError && categories.length === 0 && (
          <p className="text-base leading-none text-black/60">
            {t("filters.noCategories")}
          </p>
        )}

        {!isLoading && !isError && categories.length > 0 && (
          <ul className="flex flex-col gap-5">
            {categories.map((item) => {
              const slug = item.slug?.trim() || categoryQueryValue(item.name);
              const checked = selected.includes(slug);

              return (
                <li key={item.id}>
                  <label className="flex cursor-pointer items-center gap-3 text-base leading-none text-black/60">
                    <input
                      type="checkbox"
                      className="peer sr-only"
                      checked={checked}
                      onChange={() => handleCategoryChange(slug)}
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
                      {item.name}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

export default CategoriesFilter;
