import type { OrderCustomer as Customer } from "@/components/orders/ordersApi";
import { useTranslation } from "react-i18next";

type OrderCustomerProps = {
  customer: Customer;
};

export default function OrderCustomer({ customer }: OrderCustomerProps) {
  const { t } = useTranslation();
  const address = [customer.address, customer.city].filter(Boolean).join(", ");

  return (
    <section>
      <h3 className="text-sm font-medium text-black">{t("orders.customer")}</h3>
      <dl className="mt-2 grid gap-1 text-sm text-black/70">
        {customer.fullName ? (
          <div className="flex gap-2">
            <dt className="text-black/45">{t("orders.fullName")}</dt>
            <dd>{customer.fullName}</dd>
          </div>
        ) : null}
        {customer.mobile ? (
          <div className="flex gap-2">
            <dt className="text-black/45">{t("orders.mobile")}</dt>
            <dd>{customer.mobile}</dd>
          </div>
        ) : null}
        {address ? (
          <div className="flex gap-2">
            <dt className="text-black/45">{t("orders.address")}</dt>
            <dd>{address}</dd>
          </div>
        ) : null}
        {customer.notes ? (
          <div className="flex gap-2">
            <dt className="text-black/45">{t("orders.notes")}</dt>
            <dd>{customer.notes}</dd>
          </div>
        ) : null}
      </dl>
    </section>
  );
}
