import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useTranslation } from "react-i18next";

const SKELETON_COUNT = 8;

function ProductCardSkeleton() {
  return (
    <article className="w-full max-w-[295px]" aria-hidden="true">
      <Skeleton
        height="100%"
        borderRadius={20}
        containerClassName="block aspect-[295/298] w-full leading-none"
      />

      <div className="mt-4">
        <Skeleton height={27} width="75%" borderRadius={6} />
      </div>

      <div className="mt-2 flex items-center gap-[13px]">
        <span className="flex items-center gap-[5px]">
          {Array.from({ length: 5 }, (_, index) => (
            <Skeleton key={index} width={19} height={19} borderRadius={4} />
          ))}
        </span>
        <Skeleton width={40} height={19} borderRadius={4} />
      </div>

      <div className="mt-2">
        <Skeleton width={90} height={32} borderRadius={6} />
      </div>
    </article>
  );
}

type ProductSkeletonGridProps = {
  count?: number;
  className?: string;
};

function ProductSkeletonGrid({
  count = SKELETON_COUNT,
  className = "grid grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
}: ProductSkeletonGridProps) {
  const { t } = useTranslation();
  return (
    <SkeletonTheme baseColor="#F0F0F0" highlightColor="#E8E8E8">
      <div
        className={className}
        role="status"
        aria-label={t("shop.loadingProducts")}
      >
        {Array.from({ length: count }, (_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </SkeletonTheme>
  );
}

export default ProductSkeletonGrid;
