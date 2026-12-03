import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function ProductDetailsSkeleton() {
  return (
    <SkeletonTheme baseColor="#F0F0F0" highlightColor="#E8E8E8">
      <div className="mx-auto w-full max-w-[1240px] px-4 pb-20 xl:px-0" aria-hidden>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,610px)_minmax(0,1fr)] lg:gap-10">
          <div className="flex flex-col gap-3 md:flex-row">
            <Skeleton
              borderRadius={20}
              containerClassName="hidden md:block md:h-[530px] md:w-[152px]"
              className="h-full"
            />
            <Skeleton
              borderRadius={20}
              containerClassName="block aspect-[444/530] w-full md:h-[530px] md:max-w-[444px]"
            />
          </div>
          <div>
            <Skeleton height={40} width="80%" borderRadius={8} />
            <div className="mt-4">
              <Skeleton height={19} width={140} borderRadius={6} />
            </div>
            <div className="mt-5">
              <Skeleton height={32} width={120} borderRadius={6} />
            </div>
            <div className="mt-5">
              <Skeleton count={3} height={16} borderRadius={6} />
            </div>
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
}

export default ProductDetailsSkeleton;
