import OrderStatusBadge from "@/components/orders/components/OrderStatusBadge";
import type { Order } from "@/components/orders/ordersApi";
import { useTranslation } from "react-i18next";

type OrderMetaProps = {
  order: Order;
};

export default function OrderMeta({ order }: OrderMetaProps) {
  const { t, i18n } = useTranslation();
  const placed = order.createdAt ? new Date(order.createdAt) : null;
  const dateLabel = placed && !Number.isNaN(placed.getTime())
    ? new Intl.DateTimeFormat(i18n.language, { dateStyle: "medium", timeStyle: "short" }).format(placed)
    : "";

  return (
    <div className="flex flex-col gap-3 border-b border-black/10 pb-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <p className="text-xs font-medium tracking-[0.12em] text-black/45 uppercase">{t("orders.orderId")}</p>
        <p className="mt-1 truncate font-mono text-sm text-black" title={order.id}>{order.id}</p>
        {dateLabel ? <p className="mt-1 text-sm text-black/60">{dateLabel}</p> : null}
      </div>
      <div className="flex flex-wrap gap-2">
        <OrderStatusBadge value={order.status} group="status" />
        <OrderStatusBadge value={order.paymentStatus} group="paymentStatus" />
      </div>
    </div>
  );
}
