import OrderCustomer from "@/components/orders/components/OrderCustomer";
import OrderItems from "@/components/orders/components/OrderItems";
import OrderMeta from "@/components/orders/components/OrderMeta";
import OrderTotals from "@/components/orders/components/OrderTotals";
import type { Order } from "@/components/orders/ordersApi";

type OrderCardProps = {
  order: Order;
};

export default function OrderCard({ order }: OrderCardProps) {
  return (
    <article className="rounded-[20px] border border-black/10 px-5 py-5 sm:px-6">
      <OrderMeta order={order} />
      <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(220px,0.8fr)]">
        <div className="flex min-w-0 flex-col gap-5">
          <OrderCustomer customer={order.customer} />
          <OrderItems items={order.items} status={order.status} />
        </div>
        <OrderTotals order={order} />
      </div>
    </article>
  );
}
