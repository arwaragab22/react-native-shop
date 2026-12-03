import OrdersEmpty from "@/components/orders/components/OrdersEmpty";
import OrdersError from "@/components/orders/components/OrdersError";
import OrdersHeader from "@/components/orders/components/OrdersHeader";
import OrdersList from "@/components/orders/components/OrdersList";
import OrdersSkeleton from "@/components/orders/components/OrdersSkeleton";
import { useOrders } from "@/components/orders/hooks/useOrders";

export default function Orders() {
  const { orders, loading, error, reload } = useOrders();
  const loadingOrders = loading === "idle" || loading === "pending";
  const failed = loading === "failed" || error != null;

  return (
    <div className="min-h-full bg-white">
      <div className="mx-auto w-full max-w-[1240px] px-4 pb-20 pt-2 xl:px-0">
        <OrdersHeader count={orders.length} showCount={!loadingOrders && !failed && orders.length > 0} />
        {loadingOrders ? (
          <OrdersSkeleton />
        ) : failed ? (
          <OrdersError onRetry={reload} />
        ) : orders.length === 0 ? (
          <OrdersEmpty />
        ) : (
          <OrdersList orders={orders} />
        )}
      </div>
    </div>
  );
}
