import { CircleCheck, CircleX, Clock, LoaderCircle, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useSearchParams } from "react-router";
import axios from "axios"
export type PaymentResultStatus = "loading" | "success" | "pending" | "error";
import { removeCart } from "@/store/cart/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { clearSavedCart } from "@/store/cart/service/cartApi";
import { API_URL } from "@/lib/api";
import { auth, getAuthToken } from "@/lib/firebase";
import { fetchOrders } from "@/components/orders/ordersSlice";

const POLL_INTERVAL_MS = 3000;
const MAX_WAIT_MS = 60000;
const FAILED_PAYMENT_STATUSES = new Set(["failed", "canceled", "cancelled"]);

function isAbortError(error: unknown) {
  return axios.isAxiosError(error) && (error.code === "ERR_CANCELED" || error.name === "CanceledError");
}

// 404 means the webhook has not written stripeSessionId yet. 408, 429, and 5xx can clear on the next tick.
function isRealRequestFailure(error: unknown) {
  if (isAbortError(error)) return false;
  if (!axios.isAxiosError(error)) return true;
  const status = error.response?.status;
  if (status == null || status === 404 || status === 408 || status === 429 || status >= 500) {
    return false;
  }
  return true;
}


const iconTone: Record<PaymentResultStatus, string> = {
  loading: "text-black",
  success: "text-[#16A34A]",
  pending: "text-black",
  error: "text-[#DC2626]",
};

type ResultView = {
  title: string;
  message?: string;
  icon: LucideIcon;
  spin?: boolean;
};

export default function ReturnPage() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const uid = user?.uid;
  const uidRef = useRef(uid);
  uidRef.current = uid;
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const session_id = searchParams.get("session_id");
  const [status, setStatus] = useState<PaymentResultStatus>(session_id ? "loading" : "error");
  useEffect(() => {
    if (!session_id) {
      setStatus("error");
      return;
    }

    let stopped = false;
    let cancelled = false;
    let inFlight = false;
    let intervalId = 0;
    const startedAt = Date.now();
    const controller = new AbortController();

    const stop = () => {
      stopped = true;
      window.clearInterval(intervalId);
      controller.abort();
    };

    const poll = async () => {
      if (stopped || inFlight) return;
      if (Date.now() - startedAt >= MAX_WAIT_MS) {
        setStatus("pending");
        stop();
        return;
      }

      inFlight = true;
      try {
        const token = await getAuthToken();
        if (stopped) return;

        const response = await axios.get(
          `${API_URL}/order-status/${session_id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
            signal: controller.signal,
          },
        );
        if (stopped) return;

        const paymentStatus = response.data?.paymentStatus;
        if (paymentStatus === "paid") {
          stopped = true;
          window.clearInterval(intervalId);
          if (!cancelled) setStatus("success");
          try {
            dispatch(removeCart());
            await clearSavedCart(uidRef.current);
            const currentUid = uidRef.current ?? auth.currentUser?.uid;
            if (!cancelled && currentUid) dispatch(fetchOrders(currentUid));
          } catch (cartError) {
            console.error(cartError);
          }
          return;
        }

        if (typeof paymentStatus === "string" && FAILED_PAYMENT_STATUSES.has(paymentStatus)) {
          setStatus("error");
          stop();
        }
      } catch (error) {
        if (stopped || isAbortError(error)) return;
        if (isRealRequestFailure(error)) {
          console.error(error);
          setStatus("error");
          stop();
          return;
        }
        const waitingForWebhook = axios.isAxiosError(error) && error.response?.status === 404;
        if (!waitingForWebhook) console.error(error);
      } finally {
        inFlight = false;
        if (!stopped && Date.now() - startedAt >= MAX_WAIT_MS) {
          setStatus("pending");
          stop();
        }
      }
    };

    setStatus("loading");
    void poll();
    intervalId = window.setInterval(() => {
      void poll();
    }, POLL_INTERVAL_MS);

    return () => {
      cancelled = true;
      stop();
    };
  }, [session_id, dispatch]);
  const views: Record<PaymentResultStatus, ResultView> = {
    loading: {
      title: t("return.loading"),
      icon: LoaderCircle,
      spin: true,
    },
    success: {
      title: t("return.successTitle"),
      message: t("return.successMessage"),
      icon: CircleCheck,
    },
    pending: {
      title: t("return.pendingTitle"),
      message: t("return.pendingMessage"),
      icon: Clock,
    },
    error: {
      title: t("return.errorTitle"),
      message: t("return.errorMessage"),
      icon: CircleX,
    },
  };

  const view = views[status];
  const Icon = view.icon;

  return (
    <div className="min-h-full bg-white">
      <div className="mx-auto w-full max-w-[1240px] px-4 pb-20 pt-2 xl:px-0">
        <section
          className="mx-auto mt-6 flex max-w-[640px] flex-col items-center px-2 py-10 text-center sm:mt-8 sm:py-16"
          role={status === "error" ? "alert" : "status"}
          aria-live="polite"
          aria-busy={status === "loading"}
        >
          <div className="relative flex size-[120px] items-center justify-center sm:size-[148px]">
            <span aria-hidden className="absolute inset-0 rounded-full bg-[#F0F0F0]" />
            <span aria-hidden className="absolute inset-3 rounded-full border border-black/10 sm:inset-4" />
            <Icon
              aria-hidden
              strokeWidth={1.5}
              className={`relative size-12 sm:size-14 ${iconTone[status]} ${view.spin ? "animate-spin motion-reduce:animate-none" : ""}`}
            />
          </div>

          <h1 className="mt-8 font-display text-[28px] font-bold leading-tight text-black sm:text-[40px]">
            {view.title}
          </h1>

          {view.message ? (
            <p className="mt-4 max-w-[460px] text-sm leading-6 text-black/60 sm:text-base sm:leading-[26px]">
              {view.message}
            </p>
          ) : null}

          <Link
            to="/shop"
            className="mt-8 flex h-[52px] w-full items-center justify-center rounded-full bg-black px-8 text-sm font-medium text-white transition-colors hover:bg-black/85 sm:h-14 sm:w-auto sm:min-w-[220px] sm:px-10 sm:text-base"
          >
            {t("return.continueShopping")}
          </Link>
        </section>
      </div>
    </div>
  );
}
