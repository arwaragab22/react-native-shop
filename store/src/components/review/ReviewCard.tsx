import ReviewStars from "@/components/productDetails/ReviewStars";
import type { ProductReviewItem } from "@/components/review/hooks/useProductReviews";
import AppImage from "@/components/ui/AppImage";
import { User } from "lucide-react";
import { useTranslation } from "react-i18next";

type ReviewCardProps = {
  review: ProductReviewItem;
};

function formatReviewDate(value: string | null, language: string) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString(language, { month: "long", day: "numeric", year: "numeric" });
}

export default function ReviewCard({ review }: ReviewCardProps) {
  const { t, i18n } = useTranslation();
  const posted = formatReviewDate(review.createdAt, i18n.language);
  const name = review.displayName.trim() || t("product.reviewer");

  return (
    <article className="rounded-[20px] border border-black/10 bg-white px-5 py-5 sm:px-6 sm:py-6">
      <div className="flex gap-3.5">
        <span
          aria-hidden
          className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F0F0F0] ring-1 ring-black/5"
        >
          {review.avatarUrl ? (
            <AppImage src={review.avatarUrl} alt="" className="h-full w-full object-cover" />
          ) : (
            <User className="size-[18px] text-black/80" strokeWidth={1.75} />
          )}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <p className="truncate text-base font-semibold text-black">{name}</p>
            {posted ? (
              <time dateTime={review.createdAt ?? undefined} className="shrink-0 text-xs text-black/45 sm:text-sm">
                {posted}
              </time>
            ) : null}
          </div>
          <div className="mt-1.5">
            <ReviewStars rating={review.rating} id={`review-${review.id}`} />
          </div>
        </div>
      </div>
      {review.review ? (
        <p className="mt-4 border-t border-black/5 pt-4 text-sm leading-6 text-black/60 sm:text-[15px]">
          {review.review}
        </p>
      ) : null}
    </article>
  );
}
