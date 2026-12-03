import Star from "@/components/Star/Star";
import IconButton from "@/components/ui/IconButton";
import { LoaderCircle, X } from "lucide-react";
import { toast } from "sonner";
import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { addReview } from "./service/addReview";
import { useAppSelector } from "@/store/store";

type ReviewModalProps = {
  productName: string;
  onClose: () => void;
  productId:string
};

type StarRatingProps = {
  value: number;
  error: string;
  onChange: (value: number) => void;
};

function StarRating({ value, error, onChange }: StarRatingProps) {
  const { t } = useTranslation();
  const labelId = useId();
  const errorId = useId();
  const groupName = useId();
  const [hovered, setHovered] = useState(0);
  const shown = hovered || value;

  return (
    <div className="flex flex-col gap-1.5">
      <p id={labelId} className="text-sm font-medium text-black">
        {t("orders.rating")}
      </p>
      <div
        role="radiogroup"
        aria-labelledby={labelId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="flex items-center gap-1"
        onMouseLeave={() => setHovered(0)}
      >
        {Array.from({ length: 5 }, (_, index) => {
          const star = index + 1;
          return (
            <label
              key={star}
              className="cursor-pointer rounded-sm p-0.5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-black"
              onMouseEnter={() => setHovered(star)}
            >
              <input
                type="radio"
                name={groupName}
                value={star}
                checked={value === star}
                onChange={() => onChange(star)}
                aria-label={t("orders.ratingValue", { count: star })}
                className="sr-only"
              />
              <Star amount={shown >= star ? 1 : 0} gradientId={`${groupName}-star-${star}`} size={28} />
            </label>
          );
        })}
      </div>
      {error ? (
        <p id={errorId} role="alert" className="text-sm text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function ReviewModal({ productName, onClose, productId }: ReviewModalProps) {

  const { t } = useTranslation();
  const titleId = useId();
  const reviewId = useId();
  const reviewErrorId = useId();
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [ratingError, setRatingError] = useState("");
  const [reviewError, setReviewError] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
const closing = useCallback(() => onClose(), [onClose]);  const [Loading, setLoading] = useState<boolean>(false);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();

    function handleCancel(event: Event) {
      event.preventDefault();
   closing()
    }

    dialog.addEventListener("cancel", handleCancel);
    return () => dialog.removeEventListener("cancel", handleCancel);
  }, [closing]);
    const user = useAppSelector(
    (state) => state.auth.user
  );
    if (!user) return null;
    const { uid, displayName } = user;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (Loading) return;

    const nextRatingError = rating < 1 ? t("orders.ratingRequired") : "";
    const nextReviewError = review.trim() ? "" : t("orders.reviewRequired");
    setRatingError(nextRatingError);
    setReviewError(nextReviewError);
    if (nextRatingError || nextReviewError) return;

    setLoading(true);
    try {
      await addReview({ productId, rating, review, uid, displayName });
      toast.success(t("orders.reviewSubmitted"));
      closing();
    } catch {
      toast.error(t("orders.reviewSubmitError"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <dialog
      aria-labelledby={titleId}
      ref={dialogRef}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(100%-2rem,28rem)] overflow-y-auto rounded-[20px] border border-black/10 bg-white p-0 text-black shadow-lg backdrop:bg-black/40"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <form className="flex flex-col gap-4 p-5 sm:p-6" onSubmit={handleSubmit} noValidate>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 id={titleId} className="text-lg font-semibold text-black">
              {t("orders.reviewTitle")}
            </h2>
            {productName ? <p className="mt-1 truncate text-sm text-black/55">{productName}</p> : null}
          </div>
          <IconButton
            label={t("orders.close")}
            onClick={onClose}
            className="-me-1.5 -mt-1.5 size-10 shrink-0 rounded-full text-black/70 hover:bg-[#F0F0F0] hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <X size={22} strokeWidth={1.5} />
          </IconButton>
        </div>

        <StarRating
          value={rating}
          error={ratingError}
          onChange={(value) => {
            setRating(value);
            setRatingError("");
          }}
        />

        <div className="flex flex-col gap-1.5">
          <label htmlFor={reviewId} className="text-sm font-medium text-black">
            {t("orders.review")}
          </label>
          <textarea
            id={reviewId}
            value={review}
            placeholder={t("orders.reviewPlaceholder")}
            aria-invalid={reviewError ? true : undefined}
            aria-describedby={reviewError ? reviewErrorId : undefined}
            onChange={(event) => {
              setReview(event.target.value);
              setReviewError("");
            }}
            className={`min-h-24 w-full resize-y rounded-xl border bg-white px-4 py-3 text-sm text-black outline-none placeholder:text-black/35 focus-visible:border-black ${
              reviewError ? "border-red-600" : "border-black/10"
            }`}
          />
          {reviewError ? (
            <p id={reviewErrorId} role="alert" className="text-sm text-red-600">
              {reviewError}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={Loading}
          aria-busy={Loading}
          className="inline-flex h-11 min-w-[220px] cursor-pointer items-center justify-center gap-2 self-center rounded-full bg-black px-8 text-sm font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
        >
          {Loading ? (
            <>
              <LoaderCircle className="animate-spin motion-reduce:animate-none" size={16} aria-hidden="true" />
              {t("orders.submittingReview")}
            </>
          ) : (
            t("orders.submitReview")
          )}
        </button>
      </form>
    </dialog>
  );
}
