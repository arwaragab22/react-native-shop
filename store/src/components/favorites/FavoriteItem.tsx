import { Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { formatPrice } from "@/lib/format";
import AppImage from "@/components/ui/AppImage";

export type FavoriteItemProps = {
  name: string;
  imageUrl: string;
  href: string;
  price: number;
  busy?: boolean;
  onAddToCart: () => void;
  onRemove: () => void;
};

function FavoriteItem({
  name,
  imageUrl,
  href,
  price,
  busy = false,
  onAddToCart,
  onRemove,
}: FavoriteItemProps) {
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
              aria-label={t("favorites.remove")}
              disabled={busy}
              onClick={onRemove}
              className="shrink-0 text-[#FF3333] disabled:opacity-50"
            >
              <Trash2 aria-hidden size={20} strokeWidth={1.75} className="sm:size-6" />
            </button>
          </div>

          <div className="mt-3 flex flex-col gap-3 sm:mt-auto sm:flex-row sm:items-center sm:justify-between sm:pt-4">
            <p className="text-xl font-bold leading-none text-black sm:text-2xl">
              {formatPrice(price)}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={href}
                className="inline-flex h-9 items-center justify-center rounded-full border border-black/10 px-4 text-sm font-medium text-black sm:h-11"
              >
                {t("favorites.viewProduct")}
              </Link>
              <button
                type="button"
                disabled={busy}
                onClick={onAddToCart}
                className="inline-flex h-9 items-center justify-center rounded-full bg-black px-4 text-sm font-medium text-white disabled:opacity-50 sm:h-11"
              >
                {t("favorites.addToCart")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default FavoriteItem;
