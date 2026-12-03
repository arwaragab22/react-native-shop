import { useTranslation } from "react-i18next";
import { Link } from "react-router";

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="min-h-full bg-white">
      <div className="mx-auto w-full max-w-[1240px] px-4 pb-20 pt-2 xl:px-0">
        <section className="mx-auto mt-6 flex max-w-[640px] flex-col items-center px-2 py-10 text-center sm:mt-8 sm:py-16">
          <p className="font-display text-[72px] font-bold leading-none text-black sm:text-[96px]">404</p>
          <h1 className="mt-6 font-display text-[28px] font-bold leading-none text-black sm:text-[40px]">
            {t("notFound.title")}
          </h1>
          <p className="mt-4 max-w-[460px] text-sm leading-6 text-black/60 sm:text-base sm:leading-[26px]">
            {t("notFound.message")}
          </p>
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              to="/"
              className="flex h-[52px] items-center justify-center rounded-full bg-black px-8 text-sm font-medium text-white transition-colors hover:bg-black/85 sm:h-14 sm:min-w-[200px] sm:px-10 sm:text-base"
            >
              {t("notFound.home")}
            </Link>
            <Link
              to="/shop"
              className="flex h-[52px] items-center justify-center rounded-full border border-black/15 bg-white px-8 text-sm font-medium text-black transition-colors hover:border-black sm:h-14 sm:min-w-[200px] sm:px-10 sm:text-base"
            >
              {t("notFound.shop")}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
