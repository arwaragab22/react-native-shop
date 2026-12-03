import { useTranslation } from "react-i18next";

type OrdersHeaderProps = {
  count: number;
  showCount: boolean;
};

export default function OrdersHeader({ count, showCount }: OrdersHeaderProps) {
  const { t } = useTranslation();

  return (
    <header>
      <h1 className="font-display text-[32px] font-bold uppercase leading-none text-black sm:text-[40px]">
        {t("orders.title")}
      </h1>
      {showCount ? (
        <p className="mt-3 text-sm text-black/60 sm:text-base">
          {t("orders.count", { count })}
        </p>
      ) : null}
    </header>
  );
}
