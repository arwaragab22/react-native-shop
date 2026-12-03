import type { OrderItem } from "@/components/orders/ordersApi";
import AppImage from "@/components/ui/AppImage";

import ReviewButton from "@/features/review/ReviewButton";
import { formatPrice } from "@/lib/format";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

type OrderItemsProps = {
  items: OrderItem[];
  status: string;
};

export default function OrderItems({ items, status }: OrderItemsProps) {
  const { t } = useTranslation();

  return (
    <section>
      <h3 className="text-sm font-medium text-black">{t("orders.items")}</h3>
      <ul className="mt-3 flex flex-col gap-3">
        {items.map((item, index) => {
          const name = item.name || item.productid;
          const href = item.name ? `/productdetails/${encodeURIComponent(item.name)}/${item.productid}` : "";
          return (
            <li key={`${item.productid}-${item.size}-${item.color}-${index}`} className="flex gap-3">
              {href ? (
                <Link to={href} className="size-16 shrink-0 overflow-hidden rounded-lg bg-[#F0F0F0]">
                  <AppImage src={item.imageUrl} alt={name} className="h-full w-full object-cover" />
                </Link>
              ) : (
                <span className="size-16 shrink-0 overflow-hidden rounded-lg bg-[#F0F0F0]">
                  <AppImage src={item.imageUrl} alt="" className="h-full w-full object-cover" />
                </span>
              )}
              <div className="min-w-0 flex-1">
                {href ? (
                  <Link to={href} className="block truncate text-sm font-medium text-black">{name}</Link>
                ) : (
                  <p className="truncate text-sm font-medium text-black">{name}</p>
                )}
                <p className="mt-1 text-xs text-black/55">
                  {[
                    item.size ? `${t("orders.size")}: ${item.size}` : "",
                    item.color ? `${t("orders.color")}: ${item.color}` : "",
                    `${t("orders.quantity")}: ${item.quantity}`,
                  ].filter(Boolean).join(" · ")}
                </p>
                {item.price != null ? (
                  <p className="mt-1 text-sm text-black">{formatPrice(item.price)}</p>
                ) : null}
              </div>
              {status === "completed" ? <ReviewButton productName={name} productId={item.productid} /> : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
