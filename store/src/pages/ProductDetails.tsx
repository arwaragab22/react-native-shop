import ProductDetailsSkeleton from "@/components/productDetails/ProductDetailsSkeleton";
import ProductStatus from "@/components/productDetails/ProductStatus";
import ProductSummary from "@/components/productDetails/ProductSummary";
import ShortReview from "@/components/review/ShortReview";
import {
  productImageList,
  useProductDetails,
} from "@/components/products/hooks/useProductDetails";
import ProductGallery from "@/components/slider/ProductGallery";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router";

function ProductDetails() {
  const { t } = useTranslation();
  const { id } = useParams();
  const { data, error, isPending, isError } = useProductDetails(id);

  if (!id) {
    return (
      <ProductStatus
        title={t("product.notFound")}
        message={t("product.missingId")}
      />
    );
  }

  if (isPending) {
    return <ProductDetailsSkeleton />;
  }

  if (isError || !data) {
    const notFound = error instanceof Error && error.message === "Product not found";
    return (
      <ProductStatus
        title={notFound ? t("product.notFound") : t("product.loadError")}
        message={
          notFound
            ? t("product.notInCatalog")
            : t("product.tryConnection")
        }
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1240px] bg-white px-4 pb-20 xl:px-0">
      <section className="grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,610px)_minmax(0,1fr)] lg:gap-10">
        <div className="min-w-0">
          <ProductGallery images={productImageList(data)} name={data.name} />
        </div>
        <ProductSummary product={data} />
      </section>
      <div className="mt-14 sm:mt-20">
        <ShortReview productId={data.id} />
      </div>
    </div>
  );
}

export default ProductDetails;
