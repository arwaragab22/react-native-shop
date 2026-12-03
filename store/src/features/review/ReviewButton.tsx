import ReviewModal from "@/features/review/ReviewModal";
import { useState } from "react";
import { useTranslation } from "react-i18next";

type ReviewButtonProps = {
  productName: string;
  productId:string
};

export default function ReviewButton({ productName ,productId }: ReviewButtonProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="h-8 shrink-0 self-center rounded-full bg-black px-3 text-xs font-medium text-white sm:h-9 sm:px-4 sm:text-sm"
      >
        {t("orders.addReview")}
      </button>
      {open ? <ReviewModal productName={productName}  productId={productId} onClose={() => setOpen(false)} /> : null}
    </>
  );
}
