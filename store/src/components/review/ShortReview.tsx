import EmptyReview from "@/components/review/EmptyReview";
import ReviewCard from "@/components/review/ReviewCard";
import { useProductReviews } from "@/components/review/hooks/useProductReviews";
import { useTranslation } from "react-i18next";

type ShortReviewProps = {
  productId: string;
};

function ReviewsSkeleton() {
  return (
    <div className="mt-7 grid gap-5 lg:grid-cols-2" aria-hidden>
      {Array.from({ length: 2 }, (_, index) => (
        <div key={index} className="h-[160px] animate-pulse rounded-[20px] bg-[#F0F0F0]" />
      ))}
    </div>
  );
}

export default function ShortReview({ productId }: ShortReviewProps) {
  const { t } = useTranslation();
  const { data, isLoading, isError, refetch } = useProductReviews(productId);
  const reviews = data ?? [];

  return (
    <section>
      <h2 className="text-xl font-bold text-black sm:text-2xl">
        {t("product.allReviews")}
        {!isLoading && !isError && reviews.length > 0 ? <span> ({reviews.length})</span> : null}
      </h2>

      {isLoading ? <ReviewsSkeleton /> : null}

      {isError ? (
        <div className="py-12 text-center">
          <p className="text-base text-red-600">{t("product.reviewsLoadError")}</p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-black px-8 text-sm font-medium text-white transition-colors hover:bg-black/85"
          >
            {t("product.tryAgain")}
          </button>
        </div>
      ) : null}

      {!isLoading && !isError && reviews.length === 0 ? <EmptyReview /> : null}

      {!isLoading && !isError && reviews.length > 0 ? (
        <ul className="mt-7 grid list-none gap-5 lg:grid-cols-2">
          {reviews.map((review) => (
            <li key={review.id}>
              <ReviewCard review={review} />
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
