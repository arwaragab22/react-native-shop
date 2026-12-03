import ProductCard from "@/components/products/ProductCard";
import { Link } from "react-router";
import useProducts from "../products/hooks/Product";
import type { Product } from "@/store/Types";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

function ViewAllLink() {
  const { t } = useTranslation();
  return (
    <Link
      to="/newArrials"
      className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-black/55 transition-colors duration-200 hover:text-black sm:text-base"
    >
      {t("arrivals.viewAll")}
      <ArrowRight
        aria-hidden
        size={16}
        strokeWidth={1.75}
        className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
      />
    </Link>
  );
}

function NewArrivalsHeader() {
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="font-display text-[28px] font-bold leading-none text-black sm:text-[32px] lg:text-5xl">
        {t("arrivals.title")}
      </h2>
      <ViewAllLink />
    </div>
  );
}

function Newarrival() {
  const { t } = useTranslation();
  const { data, error, isPending } = useProducts({ sort: "newest", limit: 4 });

  if (isPending) {
    return (
      <section className="mx-auto w-full max-w-[1240px] px-4 py-16 xl:px-0">
        <NewArrivalsHeader />
        <p className="mt-14 text-center text-base text-black/60">{t("arrivals.loading")}</p>
      </section>
    );
  }

  if (error || !data) {
    return (
      <section className="mx-auto w-full max-w-[1240px] px-4 py-16 xl:px-0">
        <NewArrivalsHeader />
        <p className="mt-14 text-center text-base text-red-600">
          {t("arrivals.error")}
        </p>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-[1240px] px-4 py-16 xl:px-0">
      <NewArrivalsHeader />
      <div className="mt-8 grid grid-cols-1 justify-items-center gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
        {data.map((p: Product) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

export default Newarrival;
