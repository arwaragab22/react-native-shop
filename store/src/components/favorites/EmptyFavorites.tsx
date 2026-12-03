import { Heart } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

export default function EmptyFavorites() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto mt-6 flex max-w-[560px] flex-col items-center px-2 py-10 text-center sm:mt-8 sm:py-16">
      <div className="relative flex size-[120px] items-center justify-center sm:size-[148px]">
        <span aria-hidden className="absolute inset-0 rounded-full bg-[#F0F0F0]" />
        <span aria-hidden className="absolute inset-3 rounded-full border border-black/10 sm:inset-4" />
        <Heart aria-hidden className="relative size-12 text-black sm:size-14" strokeWidth={1.5} />
      </div>

      <h2 className="mt-8 font-display text-[28px] font-bold leading-none text-black sm:text-[36px]">
        {t("favorites.empty")}
      </h2>
      <p className="mt-4 max-w-[420px] text-sm leading-6 text-black/60 sm:text-base sm:leading-[26px]">
        {t("favorites.emptyDescription")}
      </p>
      <Link
        to="/shop"
        className="mt-8 flex h-[52px] w-full items-center justify-center rounded-full bg-black px-8 text-sm font-medium text-white transition-colors hover:bg-black/85 sm:h-14 sm:w-auto sm:min-w-[220px] sm:px-10 sm:text-base"
      >
        {t("favorites.continueShopping")}
      </Link>
    </section>
  );
}
