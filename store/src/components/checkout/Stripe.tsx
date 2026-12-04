import { useCallback } from "react";
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { API_URL } from "@/lib/api";
import { getAuthToken } from "@/lib/firebase";
import { useAppSelector } from "@/store/store";
import type { ShippingValues } from "./ShippingForm";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

function Stripe({shippingAddress }:{shippingAddress:ShippingValues | null}) {
  const cartLines = useAppSelector((state) => state.cart);

  const fetchClientSecret = useCallback(() => {
    return getAuthToken().then((token) => fetch(`${API_URL}/create-checkout-session`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ items: cartLines, shippingAddress, paymentMethod: "stripe" }),
    }))
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (res.status === 401 || !res.ok || typeof data.clientSecret !== "string" || !data.clientSecret) {
          throw new Error("Could not start checkout");
        }
        return data.clientSecret;
      });
  }, [cartLines]);

  return (
    <div id="checkout" className="min-h-[420px] w-full">
      <EmbeddedCheckoutProvider stripe={stripePromise} options={{ fetchClientSecret }}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  );
}

export default Stripe;
