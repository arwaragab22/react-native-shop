import { useTranslation } from "react-i18next";
import type { ProductDetailsData } from "@/components/products/hooks/useProductDetails";

type ProductDetailsInfoProps = {
  product: ProductDetailsData;
};

function ProductDetailsInfo({ product }: ProductDetailsInfoProps) {
  const { t } = useTranslation();

  return (
    <div className="max-w-[920px]">
      <p className="text-base leading-6 text-black/60">{product.description}</p>
      <dl className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
        {product.brand ? (
          <div>
            <dt className="text-sm text-black/60">{t("product.brand")}</dt>
            <dd className="mt-1 font-medium text-black">{product.brand}</dd>
          </div>
        ) : null}
        {product.category ? (
          <div>
            <dt className="text-sm text-black/60">{t("product.category")}</dt>
            <dd className="mt-1 font-medium capitalize text-black">{product.category}</dd>
          </div>
        ) : null}
        {product.dressStyle ? (
          <div>
            <dt className="text-sm text-black/60">{t("product.dressStyle")}</dt>
            <dd className="mt-1 font-medium text-black">{product.dressStyle}</dd>
          </div>
        ) : null}
        {product.color?.length ? (
          <div>
            <dt className="text-sm text-black/60">{t("product.colors")}</dt>
            <dd className="mt-1 font-medium text-black">{product.color.join(", ")}</dd>
          </div>
        ) : null}
        {product.size?.length ? (
          <div>
            <dt className="text-sm text-black/60">{t("product.sizes")}</dt>
            <dd className="mt-1 font-medium text-black">{product.size.join(", ")}</dd>
          </div>
        ) : null}
      </dl>
    </div>
  );
}

export default ProductDetailsInfo;
