import OrderStatusBadge from "@/components/orders/components/OrderStatusBadge";
import type { Order } from "@/components/orders/ordersApi";
import { formatPrice } from "@/lib/format";
import { useTranslation } from "react-i18next";

type OrderTotalsProps = {
  order: Order;
};

export default function OrderTotals({ order }: OrderTotalsProps) {
  const { t } = useTranslation();
  const rows = [
    { label: t("orders.subtotal"), value: formatPrice(order.subtotal) },
    { label: t("orders.discount"), value: `-${formatPrice(order.discount)}` },
    { label: t("orders.shipping"), value: formatPrice(order.shipping) },
  ];

  return (
    <section className="border-t border-black/10 pt-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-sm font-medium text-black">{t("orders.payment")}</h3>
        <OrderStatusBadge value={order.paymentMethod} group="paymentMethod" />
      </div>
      <dl className="flex flex-col gap-2 text-sm text-black/70">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3">
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
        <div className="mt-1 flex items-center justify-between gap-3 text-base font-bold text-black">
          <dt>{t("orders.total")}</dt>
          <dd>{formatPrice(order.total)}</dd>
        </div>
      </dl>
    </section>
  );
}
