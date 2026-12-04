import CheckoutHeader, { type CheckoutStep } from "@/components/checkout/CheckoutHeader";
import OrderSummary from "@/components/checkout/OrderSummary";
import PaymentMethods, { type PaymentMethodId } from "@/components/checkout/PaymentMethods";
import ShippingForm, { type ShippingValues } from "@/components/checkout/ShippingForm";
import EmptyCart from "@/components/cart/EmptyCart";
import { useCart } from "@/features/cart/hook/useCart";
import { useCartSyncState } from "@/features/cart/hook/useSyncCart";
import { removeCart, type CartState } from "@/store/cart/cartSlice";
import { clearSavedCart } from "@/store/cart/service/cartApi";
import { fetchOrders } from "@/components/orders/ordersSlice";
import { API_URL } from "@/lib/api";
import { getAuthToken } from "@/lib/firebase";
import { sellingPrice } from "@/lib/sellingPrice";
import { useAppDispatch, useAppSelector } from "@/store/store";
import type { Product } from "@/store/Types";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { toast } from "sonner";

const DELIVERY_FEE = 15;
const FORM_ID = "checkout-shipping";

function lineKey(line: Pick<CartState, "productid" | "size" | "color">) {
  return `${line.productid}-${line.size}-${line.color}`;
}

function unitPrice(product: Product) {
  return sellingPrice(product) ?? product.price;
}

export default function Checkout() {
const [shippingAddress, setShippingAddress] =
  useState<ShippingValues | null>(null);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const cartLines = useAppSelector((state) => state.cart);
  const { ready: cartReady, error: cartError, authReady } = useCartSyncState();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>("cod");
  const [addressConfirmed, setAddressConfirmed] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);

  const productIds = useMemo(
    () => [...new Set(cartLines.map((line) => line.productid))],
    [cartLines],
  );
  const { data, isLoading, isError } = useCart(productIds);

  const items = useMemo(() => {
    const products = (data ?? []) as Product[];
    return cartLines.flatMap((line) => {
      const product = products.find((entry) => entry.id === line.productid);
      if (!product) return [];
      const price = unitPrice(product);
      return [{
        key: lineKey(line),
        name: product.name,
        imageUrl: product.imageUrl,
        href: `/productdetails/${product.name}/${product.id}`,
        size: line.size,
        color: line.color,
        quantity: line.quantity,
        unitPrice: price,
        lineTotal: price * line.quantity,
      }];
    });
  }, [cartLines, data]);

  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const discount = 0;
  const shipping = items.length > 0 ? DELIVERY_FEE : 0;
  const total = subtotal - discount + shipping;
  const loading =
    !authReady ||
    (!cartReady && cartLines.length === 0) ||
    (productIds.length > 0 && isLoading && items.length === 0);
  const failed = cartError || isError;

  const steps: CheckoutStep[] = [
    { id: "cart", label: t("checkout.steps.cart"), status: "complete", to: "/cart" },
    { id: "details", label: t("checkout.steps.details"), status: "current" },
    { id: "confirmation", label: t("checkout.steps.confirmation"), status: "upcoming" },
  ];

  function changePaymentMethod(next: PaymentMethodId) {
    setPaymentMethod(next);
    setAddressConfirmed(false);
  }

  async function placeOrder(address: ShippingValues) {
    setShippingAddress(address);
    if (items.length === 0 || placingOrder) return;
    if (paymentMethod === "stripe") {
      setAddressConfirmed(true);
      return;
    }

    setPlacingOrder(true);
    try {
      const token = await getAuthToken();
      const response = await fetch(`${API_URL}/create-cod-order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: cartLines.map((line) => ({
            productid: line.productid,
            quantity: line.quantity,
            size: line.size,
            color: line.color,
          })),
          shippingAddress: address,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.status === 401 || !response.ok || typeof data.orderId !== "string" || !data.orderId) {
        throw new Error("Could not place order");
      }
      dispatch(removeCart());
      try {
        await clearSavedCart(user?.uid);
      } catch (error) {
        console.error(error);
      }
      if (user?.uid) dispatch(fetchOrders(user.uid));
      toast.success(t("checkout.codSuccess"));
      navigate(`/checkout/success?order_id=${encodeURIComponent(data.orderId)}`);
    } catch {
      toast.error(t("checkout.codError"));
    } finally {
      setPlacingOrder(false);
    }
  }

  return (
    <div className="min-h-full bg-white">
      <div className="mx-auto w-full max-w-[1240px] px-4 pb-20 pt-2 xl:px-0">
        <CheckoutHeader title={t("checkout.title")} stepsLabel={t("checkout.stepsLabel")} steps={steps} />

        {loading ? (
          <div className="mt-6 grid items-start gap-5 lg:grid-cols-2" aria-hidden>
            <div className="h-[420px] animate-pulse rounded-[20px] bg-[#F0F0F0]" />
            <div className="h-[280px] animate-pulse rounded-[20px] bg-[#F0F0F0]" />
          </div>
        ) : failed ? (
          <p className="py-16 text-center text-base text-red-600">{t("cart.loadError")}</p>
        ) : items.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="mt-6 grid items-start gap-5 lg:grid-cols-2">
            <div className="flex min-w-0 flex-col gap-5">
              <ShippingForm formId={FORM_ID} onSubmit={placeOrder} />
              <PaymentMethods
                value={paymentMethod}
                onChange={changePaymentMethod}
                showStripe={addressConfirmed}   shippingAddress={shippingAddress}
              />
              {paymentMethod === "stripe" && addressConfirmed ? null : (
                <button
                  type="submit"
                  form={FORM_ID}
                  disabled={placingOrder}
                  className="flex h-[54px] w-full items-center justify-center rounded-full bg-black text-sm font-medium text-white transition-colors hover:bg-black/85 disabled:cursor-not-allowed disabled:opacity-60 sm:h-[60px] sm:text-base"
                >
                  {placingOrder
                    ? t("checkout.submitting")
                    : paymentMethod === "stripe"
                      ? t("checkout.payWithCard")
                      : t("checkout.placeOrder")}
                </button>
              )}
            </div>
            <OrderSummary
              items={items}
              subtotal={subtotal}
              shipping={shipping}
              discount={discount}
              total={total}
            />
          </div>
        )}
      </div>
    </div>
  );
}
