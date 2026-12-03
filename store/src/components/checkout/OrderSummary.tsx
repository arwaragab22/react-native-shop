import { formatPrice } from "@/lib/format";
import AppImage from "@/components/ui/AppImage";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

export type SummaryItem = {
  key: string;
  name: string;
  imageUrl: string;
  href: string;
  size: string;
  color: string;
  quantity: number;
  lineTotal: number;
};

type OrderSummaryProps = {
  items: SummaryItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
};

function OrderSummary({ items, subtotal, shipping, discount, total }: OrderSummaryProps) {
  const { t } = useTranslation();

  return (
    <aside className="rounded-[20px] border border-black/10 px-5 py-5 sm:px-6 sm:py-5 lg:sticky lg:top-6">
      <h2 className="text-xl font-bold text-black sm:text-2xl">{t("cart.orderSummary")}</h2>
      <ul className="mt-5 flex flex-col gap-4">
        {items.map((item) => (
          <li key={item.key} className="flex gap-3">
            <Link
              to={item.href}
              className="size-16 shrink-0 overflow-hidden rounded-lg bg-[#F0F0F0] sm:size-[72px]"
            >
              <AppImage src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-3">
                <Link to={item.href} className="min-w-0 break-words text-sm font-bold leading-snug text-black sm:text-base">
                  {item.name}
                </Link>
                <p className="shrink-0 text-sm font-bold text-black sm:text-base">{formatPrice(item.lineTotal)}</p>
              </div>
              <dl className="mt-1 space-y-0.5 text-xs leading-5 text-black/60">
                {item.size ? (
                  <div className="flex gap-1">
                    <dt>{t("cart.size")}:</dt>
                    <dd className="text-black">{item.size}</dd>
                  </div>
                ) : null}
                {item.color ? (
                  <div className="flex gap-1">
                    <dt>{t("cart.color")}:</dt>
                    <dd className="text-black">{item.color}</dd>
                  </div>
                ) : null}
              </dl>
              <p className="mt-1 text-xs text-black/60">
                {t("checkout.quantity", { count: item.quantity })}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <dl className="mt-5 space-y-5 text-base sm:text-xl">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-black/60">{t("cart.subtotal")}</dt>
          <dd className="font-bold text-black">{formatPrice(subtotal)}</dd>
        </div>
        {discount > 0 ? (
          <div className="flex items-center justify-between gap-4">
            <dt className="text-black/60">{t("cart.discount")}</dt>
            <dd className="font-bold text-[#FF3333]">-{formatPrice(discount)}</dd>
          </div>
        ) : null}
        <div className="flex items-center justify-between gap-4">
          <dt className="text-black/60">{t("cart.delivery")}</dt>
          <dd className="font-bold text-black">{formatPrice(shipping)}</dd>
        </div>
      </dl>
      <div className="my-5 border-t border-black/10" />
      <div className="flex items-center justify-between gap-4 text-base sm:text-xl">
        <p className="text-black">{t("cart.total")}</p>
        <p className="font-bold text-black">{formatPrice(total)}</p>
      </div>
    </aside>
  );
}

export default OrderSummary;
