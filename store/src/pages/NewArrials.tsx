
import useInfiniteProducts from '@/components/products/hooks/useInfiniteProducts';
import ProductCard from '@/components/products/ProductCard';
import ProductSkeletonGrid from '@/components/products/ProductSkeleton';
import Button from '@/components/ui/Button';
import { useTranslation } from 'react-i18next';

const productGridClassName =
  "mx-auto grid w-full max-w-[1240px] grid-cols-1 justify-items-center gap-5 px-4 py-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:px-0";

function NewArrialspage() {
  const { t } = useTranslation();
  const { data, isPending ,fetchNextPage ,hasNextPage ,isFetchingNextPage} = useInfiniteProducts({ sort: "newest" ,limit:10});
const products = data?.pages.flatMap((page) => page.data) ?? [];

  return (
    <section className="min-h-full bg-white">
      {isPending ? (
        <ProductSkeletonGrid className={productGridClassName} />
      ) : (
        data && (
          <div className={productGridClassName}>
 {products.map((p) => (
  <ProductCard key={p.id} product={p} />
))}
          </div>
        )
      )}
      {hasNextPage ? (
        <div className="flex justify-center px-4 pb-16">
          <Button
            type="button"
            size="md"
            variant="outlined"
            className="w-fit min-w-36"
            loading={isFetchingNextPage ? "pending" : "idle"}
            loadingText={t("shop.loading")}
            onClick={() => fetchNextPage()}
          >
            {t("shop.loadMore")}
          </Button>
        </div>
      ) : null}
    </section>
  );
}

export default NewArrialspage