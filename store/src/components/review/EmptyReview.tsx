import { MessageSquare } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function EmptyReview() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto flex max-w-[480px] flex-col items-center px-2 py-10 text-center sm:py-14">
      <div className="relative flex size-[104px] items-center justify-center sm:size-[120px]">
        <span aria-hidden className="absolute inset-0 rounded-full bg-[#F0F0F0]" />
        <span aria-hidden className="absolute inset-3 rounded-full border border-black/10" />
        <MessageSquare aria-hidden className="relative size-10 text-black sm:size-12" strokeWidth={1.5} />
      </div>
      <h3 className="mt-6 text-xl font-bold text-black sm:text-2xl">{t("product.noReviewsTitle")}</h3>
      <p className="mt-3 max-w-[360px] text-sm leading-6 text-black/60 sm:text-base">
        {t("product.noReviewsDescription")}
      </p>
    </div>
  );
}
