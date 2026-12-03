import { Minus, Plus, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { formatPrice } from "@/lib/format";
import AppImage from "@/components/ui/AppImage";

export type CartItemProps = {
  name: string;
  imageUrl: string;
  href: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
  busy?: boolean;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
};

function CartItem({
  name,
  imageUrl,
  href,
  size,
  color,
  price,
  quantity,
  busy = false,
  onQuantityChange,
  onRemove,
}: CartItemProps) {
  const { t } = useTranslation();

  return (
    <article className="rounded-[20px] border border-black/10 p-3.5 sm:p-6">
      <div className="flex gap-3.5 sm:gap-4">
        <Link
          to={href}
          className="size-[99px] shrink-0 overflow-hidden rounded-lg bg-[#F0F0F0] sm:size-[124px]"
        >
          <AppImage src={imageUrl} alt={name} className="h-full w-full object-cover" />
        </Link>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-start justify-between gap-3">
            <Link to={href} className="min-w-0 break-words text-base font-bold leading-snug text-black sm:text-xl">
              {name}
            </Link>
            <button
              type="button"
              aria-label={t("cart.remove")}
              disabled={busy}
              onClick={onRemove}
              className="shrink-0 text-[#FF3333] disabled:opacity-50"
            >
              <Trash2 aria-hidden size={20} strokeWidth={1.75} className="sm:size-6" />
            </button>
          </div>

          <dl className="mt-1 space-y-0.5 text-xs leading-5 sm:text-sm">
            {size ? (
              <div className="flex gap-1">
                <dt className="text-black/60">{t("cart.size")}:</dt>
                <dd className="text-black">{size}</dd>
              </div>
            ) : null}
            {color ? (
              <div className="flex gap-1">
                <dt className="text-black/60">{t("cart.color")}:</dt>
                <dd className="text-black">{color}</dd>
              </div>
            ) : null}
          </dl>

          <div className="mt-3 flex items-center justify-between gap-3 sm:mt-auto sm:pt-4">
            <p className="text-xl font-bold leading-none text-black sm:text-2xl">
              {formatPrice(price * quantity)}
            </p>
            <div className="flex h-8 min-w-[105px] items-center justify-between rounded-full bg-[#F0F0F0] px-3.5 sm:h-11 sm:min-w-[126px] sm:px-4">
              <button
                type="button"
                aria-label={t("cart.decrease")}
                disabled={busy || quantity <= 1}
                onClick={() => onQuantityChange(quantity - 1)}
                className="text-black disabled:opacity-40"
              >
                <Minus aria-hidden size={16} strokeWidth={1.75} className="sm:size-5" />
              </button>
              <span className="min-w-4 text-center text-sm font-medium text-black sm:text-base">
                {quantity}
              </span>
              <button
                type="button"
                aria-label={t("cart.increase")}
                disabled={busy}
                onClick={() => onQuantityChange(quantity + 1)}
                className="text-black disabled:opacity-40"
              >
                <Plus aria-hidden size={16} strokeWidth={1.75} className="sm:size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default CartItem;
