import CartItem from "@/components/cart/CartItem";
import EmptyCart from "@/components/cart/EmptyCart";
import { useCart } from "@/features/cart/hook/useCart";
import { useCartSyncState } from "@/features/cart/hook/useSyncCart";
import { formatPrice } from "@/lib/format";
import { sellingPrice } from "@/lib/sellingPrice";
import { addToCart, removeFromCart } from "@/store/cart/cartSlice";
import { handleAddToCart, removeCartItem, type CartItem as CartLine } from "@/store/cart/service/cartservice";
import { useAppDispatch, useAppSelector } from "@/store/store";
import type { Product } from "@/store/Types";
import { ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { toast } from "sonner";

const DELIVERY_FEE = 15;

function lineKey(line: Pick<CartLine, "productid" | "size" | "color">) {
  return `${line.productid}-${line.size}-${line.color}`;
}

function unitPrice(product: Product) {
  return sellingPrice(product) ?? product.price;
}

export default function Cart() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const cartLines = useAppSelector((state) => state.cart);
  const { ready: cartReady, error: cartError, authReady } = useCartSyncState();
  const [pendingKey, setPendingKey] = useState<string | null>(null);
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
      return [{
        key: lineKey(line),
        line,
        name: product.name,
        imageUrl: product.imageUrl,
        href: `/productdetails/${product.name}/${product.id}`,
        unitPrice: unitPrice(product),
      }];
    });
  }, [cartLines, data]);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.line.quantity, 0);
  const total = subtotal + (items.length > 0 ? DELIVERY_FEE : 0);
  const loading = !authReady || (!cartReady && cartLines.length === 0) || (productIds.length > 0 && isLoading && items.length === 0);
  const failed = cartError || isError;

  async function changeQuantity(line: CartLine, quantity: number, name: string) {
    const key = lineKey(line);
    setPendingKey(key);
    try {
      const nextLine = { ...line, quantity, mode: "set" as const };
      await handleAddToCart(nextLine);
      dispatch(addToCart(nextLine));
    } catch {
      toast.error(t("cart.updateError", { name }));
    } finally {
      setPendingKey(null);
    }
  }

  async function removeLine(line: CartLine, name: string) {
    const key = lineKey(line);
    setPendingKey(key);
    try {
      await removeCartItem(line);
      dispatch(removeFromCart(line));
      toast.success(t("cart.removed", { name }));
    } catch {
      toast.error(t("cart.removeError", { name }));
    } finally {
      setPendingKey(null);
    }
  }

  return (
    <div className="min-h-full bg-white">
    <div className="mx-auto w-full max-w-[1240px] px-4 pb-20 pt-2 xl:px-0">
      <h1 className="font-display text-[32px] font-bold uppercase leading-none text-black sm:text-[40px]">
        {t("cart.title")}
      </h1>

      {loading ? (
        <div className="mt-6 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_505px]" aria-hidden>
          <div className="flex flex-col gap-5">
            {Array.from({ length: 2 }, (_, index) => (
              <div key={index} className="h-[140px] animate-pulse rounded-[20px] bg-[#F0F0F0] sm:h-[172px]" />
            ))}
          </div>
          <div className="h-[280px] animate-pulse rounded-[20px] bg-[#F0F0F0]" />
        </div>
      ) : failed ? (
        <p className="py-16 text-center text-base text-red-600">{t("cart.loadError")}</p>
      ) : items.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="mt-5 grid items-start gap-5 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_505px]">
          <div className="flex min-w-0 flex-col gap-4 sm:gap-5">
            {items.map((item) => (
              <CartItem
                key={item.key}
                name={item.name}
                imageUrl={item.imageUrl}
                href={item.href}
                size={item.line.size}
                color={item.line.color}
                price={item.unitPrice}
                quantity={item.line.quantity}
                busy={pendingKey === item.key}
                onQuantityChange={(quantity) => changeQuantity(item.line, quantity, item.name)}
                onRemove={() => removeLine(item.line, item.name)}
              />
            ))}
          </div>

          <aside className="rounded-[20px] border border-black/10 px-5 py-5 sm:px-6 sm:py-5">
            <h2 className="text-xl font-bold text-black sm:text-2xl">{t("cart.orderSummary")}</h2>
            <dl className="mt-5 space-y-5 text-base sm:text-xl">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-black/60">{t("cart.subtotal")}</dt>
                <dd className="font-bold text-black">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-black/60">{t("cart.delivery")}</dt>
                <dd className="font-bold text-black">{formatPrice(DELIVERY_FEE)}</dd>
              </div>
            </dl>
            <div className="my-5 border-t border-black/10" />
            <div className="flex items-center justify-between gap-4 text-base sm:text-xl">
              <p className="text-black">{t("cart.total")}</p>
              <p className="font-bold text-black">{formatPrice(total)}</p>
            </div>
            <Link
              to="/checkout"
              className="mt-6 flex h-[54px] w-full items-center justify-center gap-3 rounded-full bg-black text-sm font-medium text-white sm:h-[60px] sm:text-base"
            >
              {t("cart.checkout")}
              <ArrowRight aria-hidden size={20} strokeWidth={1.75} className="rtl:rotate-180" />
            </Link>
          </aside>
        </div>
      )}
    </div>
    </div>
  );
}
