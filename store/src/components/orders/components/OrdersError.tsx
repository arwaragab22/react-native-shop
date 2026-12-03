import { useTranslation } from "react-i18next";

type OrdersErrorProps = {
  onRetry: () => void;
};

export default function OrdersError({ onRetry }: OrdersErrorProps) {
  const { t } = useTranslation();

  return (
    <div className="py-16 text-center">
      <p className="text-base text-red-600">{t("orders.loadError")}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-black px-8 text-sm font-medium text-white transition-colors hover:bg-black/85"
      >
        {t("orders.tryAgain")}
      </button>
    </div>
  );
}
