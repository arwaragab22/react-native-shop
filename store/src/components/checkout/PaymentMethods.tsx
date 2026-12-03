import { Banknote, CreditCard } from "lucide-react";
import { useTranslation } from "react-i18next";
import Stripe from "./Stripe";
import type { ShippingValues } from "./ShippingForm";

export type PaymentMethodId = "cod" | "stripe";

type PaymentMethodsProps = {
  value: PaymentMethodId;
  onChange: (value: PaymentMethodId) => void;
  showStripe: boolean;
   shippingAddress: ShippingValues | null;
};

const OPTIONS: { id: PaymentMethodId; labelKey: string; hintKey: string }[] = [
  { id: "cod", labelKey: "checkout.payment.cod", hintKey: "checkout.payment.codHint" },
  { id: "stripe", labelKey: "checkout.payment.stripe", hintKey: "checkout.payment.stripeHint" },
];

function PaymentMethods({ value, onChange, showStripe ,shippingAddress}: PaymentMethodsProps) {
  const { t } = useTranslation();

  return (
    <section className="rounded-[20px] border border-black/10 px-5 py-5 sm:px-6">
      <h2 className="text-xl font-bold text-black sm:text-2xl">{t("checkout.paymentTitle")}</h2>
      <div role="radiogroup" aria-label={t("checkout.paymentTitle")} className="mt-5 grid gap-3">
        {OPTIONS.map((option) => {
          const selected = value === option.id;
          const Icon = option.id === "cod" ? Banknote : CreditCard;
          return (
            <label
              key={option.id}
              className={`flex cursor-pointer items-start gap-3 rounded-2xl border px-4 py-4 ${
                selected ? "border-black" : "border-black/10"
              }`}
            >
              <input
                type="radio"
                name="payment-method"
                value={option.id}
                checked={selected}
                onChange={() => onChange(option.id)}
                className="mt-1 size-4 accent-black"
              />
              <Icon aria-hidden size={20} strokeWidth={1.75} className="mt-0.5 shrink-0 text-black" />
              <span className="min-w-0">
                <span className="block text-sm font-medium text-black sm:text-base">{t(option.labelKey)}</span>
                <span className="mt-1 block text-sm text-black/60">{t(option.hintKey)}</span>
              </span>
            </label>
          );
        })}
      </div>
      {value === "stripe" && showStripe ? (
        <div className="mt-5">
          <Stripe   shippingAddress={shippingAddress}/>
        </div>
      ) : null}
    </section>
  );
}

export default PaymentMethods;
