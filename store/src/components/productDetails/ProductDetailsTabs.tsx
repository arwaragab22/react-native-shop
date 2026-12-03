import { useState } from "react";
import { useTranslation } from "react-i18next";
import ProductDetailsInfo from "@/components/productDetails/ProductDetailsInfo";
import ProductFaqs from "@/components/productDetails/ProductFaqs";
import ShortReview from "@/components/review/ShortReview";
import type { ProductDetailsData } from "@/components/products/hooks/useProductDetails";

type ProductDetailsTabsProps = {
  product: ProductDetailsData;
};

const tabs = [
  { id: "details", labelKey: "product.details" },
  { id: "reviews", labelKey: "product.reviews" },
  { id: "faqs", labelKey: "product.faqs" },
] as const;

type TabId = (typeof tabs)[number]["id"];

function ProductDetailsTabs({ product }: ProductDetailsTabsProps) {
  const { t } = useTranslation();
  const [tab, setTab] = useState<TabId>("reviews");

  return (
    <section className="mt-14 sm:mt-20">
      <div className="grid grid-cols-3 border-b border-black/10">
        {tabs.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setTab(item.id)}
              className={`border-b-2 px-1 pb-4 text-center text-sm leading-tight break-words sm:pb-5 sm:text-xl ${
                active
                  ? "border-black font-medium text-black"
                  : "border-transparent font-normal text-black/60"
              }`}
            >
              {t(item.labelKey)}
            </button>
          );
        })}
      </div>

      <div className="pt-7">
        {tab === "details" ? <ProductDetailsInfo product={product} /> : null}
        {tab === "reviews" ? <ShortReview productId={product.id} /> : null}
        {tab === "faqs" ? <ProductFaqs /> : null}
      </div>
    </section>
  );
}

export default ProductDetailsTabs;
