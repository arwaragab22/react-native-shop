import { CircleAlert, CircleCheck } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useSearchParams } from "react-router";

export default function CheckoutSuccess() {
  const { t } = useTranslation();
  const [params] = useSearchParams();
  const sessionId = params.get("session_id")?.trim() ?? "";
  const orderId = params.get("order_id")?.trim() ?? "";
  const hasOrder = sessionId.length > 0 || orderId.length > 0;
  const isCashOnDelivery = orderId.length > 0 && sessionId.length === 0;
  const titleKey = !hasOrder
    ? "checkout.success.missingTitle"
    : isCashOnDelivery
      ? "checkout.success.codTitle"
      : "checkout.success.title";
  const messageKey = !hasOrder
    ? "checkout.success.missingMessage"
    : isCashOnDelivery
      ? "checkout.success.codMessage"
      : "checkout.success.message";
  const confirmationKey = !hasOrder
    ? "checkout.success.missingOrder"
    : isCashOnDelivery
      ? "checkout.success.codConfirmation"
      : "checkout.success.orderConfirmation";

  return (
    <div className="min-h-full bg-white">
      <div className="mx-auto w-full max-w-[1240px] px-4 pb-20 pt-2 xl:px-0">
        <section className="mx-auto mt-6 flex max-w-[640px] flex-col items-center px-2 py-10 text-center sm:mt-8 sm:py-16">
          <div className="relative flex size-[120px] items-center justify-center sm:size-[148px]">
            <span
              aria-hidden
              className="absolute inset-0 animate-success-ring rounded-full bg-[#F0F0F0] motion-reduce:animate-none"
            />
            <span aria-hidden className="absolute inset-0 rounded-full bg-[#F0F0F0]" />
            <span aria-hidden className="absolute inset-3 rounded-full border border-black/10 sm:inset-4" />
            {hasOrder ? (
              <CircleCheck
                aria-hidden
                className="relative size-12 animate-success-in text-black motion-reduce:animate-none sm:size-14"
                strokeWidth={1.5}
              />
            ) : (
              <CircleAlert
                aria-hidden
                className="relative size-12 animate-success-in text-black motion-reduce:animate-none sm:size-14"
                strokeWidth={1.5}
              />
            )}
          </div>

          <h1 className="mt-8 font-display text-[28px] font-bold leading-none text-black sm:text-[40px]">
            {t(titleKey)}
          </h1>
          <p className="mt-4 max-w-[460px] text-sm leading-6 text-black/60 sm:text-base sm:leading-[26px]">
            {t(messageKey)}
          </p>
          <p className="mt-3 max-w-[460px] text-sm leading-6 text-black/80 sm:text-base sm:leading-[26px]">
            {t(confirmationKey)}
          </p>

          {sessionId ? (
            <p className="mt-6 max-w-full rounded-full bg-[#F0F0F0] px-4 py-2 text-xs text-black/70 sm:text-sm">
              <span>{t("checkout.success.reference")}</span>
              {": "}
              <span dir="ltr" className="font-medium break-all text-black">
                {sessionId}
              </span>
            </p>
          ) : null}

          <Link
            to="/shop"
            className="mt-8 flex h-[52px] w-full items-center justify-center rounded-full bg-black px-8 text-sm font-medium text-white transition-colors hover:bg-black/85 sm:h-14 sm:w-auto sm:min-w-[220px] sm:px-10 sm:text-base"
          >
            {t("checkout.success.continueShopping")}
          </Link>
        </section>
      </div>
    </div>
  );
}
