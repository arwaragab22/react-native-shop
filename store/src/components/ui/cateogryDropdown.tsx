import { useAppDispatch, useAppSelector } from "@/store/store";
import { fetchCateogies } from "@/store/cateogry/cateogrythunk";
import type { cateogry } from "@/store/Types";
import { useNavigate, useSearchParams } from "react-router";
import AppImage from "@/components/ui/AppImage";
import { categoryQueryValue } from "@/components/shop/filters/data";
import { useTranslation } from "react-i18next";

type CateogryDropdownProps = {
  open: boolean;
  inline?: boolean;
  menuId?: string;
  onNavigate?: () => void;
};

function CategoryThumb({ item }: { item: cateogry }) {
  return (
    <AppImage
      src={item.imageUrl}
      alt=""
      className="h-10 w-10 shrink-0 rounded-lg bg-[#F0F0F0] object-cover"
    />
  );
}

function CategorySkeletons() {

  return (
    <ul
      className="grid grid-cols-1 gap-1 sm:grid-cols-2 xl:grid-cols-3"
      aria-hidden
    >
      {Array.from({ length: 9 }, (_, index) => (
        <li key={index} className="flex items-center gap-3 rounded-xl px-2.5 py-2" >
          <span className="h-10 w-10 shrink-0 animate-pulse rounded-lg bg-[#F0F0F0]" />
          <span className="h-3 flex-1 animate-pulse rounded-full bg-[#F0F0F0]" />
        </li>
      ))}
    </ul>
  );
}

function CateogryDropdown({
  open,
  inline = false,
  menuId = "category-menu",
  onNavigate,
}: CateogryDropdownProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const handleGoToCategory = (category: string) => {
    const next = new URLSearchParams(params);
    next.set("category", categoryQueryValue(category));
    navigate(`/shop?${next.toString()}`);
    onNavigate?.();
  };
  
  const dispatch = useAppDispatch();
  const { cateogry, loading, error } = useAppSelector((state) => state.cateogry);
  const categories = cateogry ?? [];
  const isLoading =
    categories.length === 0 && (loading === "idle" || loading === "pending");
  const isError = categories.length === 0 && loading === "failed";

  return (
    <div
      id={menuId}
      role="region"
      aria-label={t("nav.categories")}
      aria-hidden={!open}
      inert={!open}
      className={
        inline
          ? "mt-1 w-full max-w-full rounded-2xl border border-black/10 bg-white p-3 " +
            (open ? "block" : "hidden")
          : "absolute start-0 top-full z-50 mt-3 w-[min(44rem,calc(100vw-2.5rem))] max-w-[calc(100vw-2rem)] origin-top rounded-2xl border border-black/10 bg-white p-3 shadow-[0_16px_40px_rgba(0,0,0,0.10)] transition duration-200 ease-out motion-reduce:transition-none " +
            (open
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-1 opacity-0")
      }
    >
      <p className="px-2.5 pb-2 text-xs font-medium tracking-[0.14em] text-black/45 uppercase">
        {t("nav.categories")}
      </p>

      {isLoading ? (
        <div aria-busy="true" aria-live="polite">
          <span className="sr-only">{t("nav.loadingCategories")}</span>
          <CategorySkeletons />
        </div>
      ) : null}

      {isError ? (
        <div className="flex flex-col items-start gap-3 px-2.5 py-6" role="alert">
          <p className="text-sm text-black/70">
            {t("nav.categoriesError")}
          </p>
          {error ? <p className="text-xs text-black/40">{error}</p> : null}
          <button
            type="button"
            className="rounded-full bg-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-black/80"
            onClick={() => dispatch(fetchCateogies())}
          >
            {t("nav.tryAgain")}
          </button>
        </div>
      ) : null}

      {!isLoading && !isError && categories.length === 0 ? (
        <p className="px-2.5 py-6 text-sm text-black/60">{t("nav.noCategories")}</p>
      ) : null}

      {!isLoading && !isError && categories.length > 0 ? (
        <ul className="grid max-h-[min(70vh,28rem)] grid-cols-1 gap-1 overflow-y-auto overscroll-contain sm:grid-cols-2 xl:grid-cols-3">
          {categories.map((item) => (
            <li key={item.id} >
              <button
                onClick={() => handleGoToCategory(item.slug?.trim() || item.name)}
                type="button"
                className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-start text-sm font-medium text-black transition-colors hover:bg-[#F0F0F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                <CategoryThumb item={item} />
                <span className="min-w-0 truncate">{item.name}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export default CateogryDropdown;
