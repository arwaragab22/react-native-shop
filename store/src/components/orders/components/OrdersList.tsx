import OrderCard from "@/components/orders/components/OrderCard";
import type { Order } from "@/components/orders/ordersApi";

type OrdersListProps = {
  orders: Order[];
};

export default function OrdersList({ orders }: OrdersListProps) {
  return (
    <div className="mt-5 flex min-w-0 flex-col gap-4 sm:gap-5 lg:mt-6">
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  );
}
