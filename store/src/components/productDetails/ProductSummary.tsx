import { useState } from "react";
import { Check, Heart, Minus, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import Rating from "@/components/Rating/Rating";
import { formatPrice } from "@/lib/format";
import { hasValidDiscount, sellingPrice } from "@/lib/sellingPrice";
import type { ProductDetailsData } from "@/components/products/hooks/useProductDetails";
import { isLightSwatch, productColorHex } from "@/components/productDetails/productColors";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { increaseCartLine } from "@/store/cart/cartSlice";
import { handleAddToCart } from "@/store/cart/service/cartservice";
import { beginCartMutation, useCartSyncState } from "@/features/cart/hook/useSyncCart";
import { addToFavorites, removeFromFavorites } from "@/store/favorites/favoritesSlice";
import { handleAddToFavorites, removeFavoriteItem } from "@/store/favorites/service/favoritesservice";
import { beginFavoriteMutation, useSyncFavorites } from "@/features/favorites/hook/useFavorites";
import { toast } from "sonner";

type ProductSummaryProps = {
  product: ProductDetailsData;
};

function ProductSummary({ product }: ProductSummaryProps) {
  const { t } = useTranslation();
  const colors = product.color ?? [];
  const sizes = product.size ?? [];
  const [selectedColor, setSelectedColor] = useState(colors[0] ?? "");
  const [selectedSize, setSelectedSize] = useState(sizes[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const [favoritePending, setFavoritePending] = useState(false);
  const { ready: favoritesReady } = useSyncFavorites();
  const { ready: cartReady } = useCartSyncState();
  const saved = useAppSelector((state) => state.favorites.some((item) => item.productid === product.id));
  const currentPrice = sellingPrice(product) ?? product.price;
  const onSale = hasValidDiscount(product) && product.discountPrice !== product.price;
    const dispatch = useAppDispatch()
async function addtoCart() {
   
  if (product.color?.length > 0 && !selectedColor) {
    toast.error(t("product.selectColorRequired"));
    return;
  }

  if (product.size?.length > 0 && !selectedSize) {
    toast.error(t("product.selectSizeRequired"));
    return;
  }
  if (!cartReady) return;
  setAddingToCart(true);
  try {
    const nextLine = {
      productid: product.id,
      size: selectedSize,
      color: selectedColor,
      quantity,
    };
    beginCartMutation();
    dispatch(increaseCartLine(nextLine));
    await handleAddToCart({ ...nextLine, mode: "add" });
    toast.success(t("product.addToCartSuccess", { name: product.name }));
  } catch {
    toast.error(t("product.addToCartError", { name: product.name }));
  } finally {
    setAddingToCart(false);
  }
}
async function toggleFavorite() {
  setFavoritePending(true);
  beginFavoriteMutation();
  try {
    if (saved) {
      await removeFavoriteItem({ productid: product.id });
      dispatch(removeFromFavorites({ productid: product.id }));
      toast.success(t("favorites.removed", { name: product.name }));
    } else {
      await handleAddToFavorites({ productid: product.id });
      dispatch(addToFavorites({ productid: product.id }));
      toast.success(t("favorites.added", { name: product.name }));
    }
  } catch {
    toast.error(t("favorites.updateError", { name: product.name }));
  } finally {
    setFavoritePending(false);
  }
}
  return (
    <div className="min-w-0">
      <h1 className="break-words text-[28px] font-bold leading-none text-black sm:text-[40px]">
        {product.name}
      </h1>

      <Rating rating={product.rating} productId={product.id} />

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <p className="text-[28px] font-bold leading-none text-black sm:text-[32px]">
          {formatPrice(currentPrice)}
        </p>
        {onSale ? (
          <>
            <p className="text-[28px] font-bold leading-none text-black/40 line-through sm:text-[32px]">
              {formatPrice(product.price)}
            </p>
            {product.discountPercentage != null ? (
              <span
                dir="ltr"
                className="inline-block rounded-full bg-[#FF3333]/10 px-3.5 py-1.5 text-sm font-medium leading-none text-[#FF3333] [unicode-bidi:isolate]"
              >
                {`-${product.discountPercentage}%`}
              </span>
            ) : null}
          </>
        ) : null}
      </div>

      <p className="mt-5 max-w-[590px] text-base leading-6 text-black/60">
        {product.description}
      </p>

      {colors.length > 0 ? (
        <fieldset className="mt-6 border-t border-black/10 pt-6">
          <legend className="text-base text-black/60">{t("product.selectColors")}</legend>
          <div className="mt-4 flex flex-wrap gap-4">
            {colors.map((color) => {
              const hex = productColorHex(color);
              const selected = selectedColor === color;
              return (
                <button
                  key={color}
                  type="button"
                  aria-label={color}
                  aria-pressed={selected}
                  onClick={() => setSelectedColor(color)}
                  className={`flex size-[37px] items-center justify-center rounded-full ${
                    isLightSwatch(hex) ? "border border-black/15" : ""
                  }`}
                  style={{ backgroundColor: hex }}
                >
                  {selected ? (
                    <Check
                      aria-hidden
                      size={16}
                      strokeWidth={2.75}
                      className={isLightSwatch(hex) ? "text-black" : "text-white"}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      {sizes.length > 0 ? (
        <fieldset className="mt-6 border-t border-black/10 pt-6">
          <legend className="text-base text-black/60">{t("product.chooseSize")}</legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {sizes.map((size) => {
              const selected = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-full px-6 py-3 text-sm leading-none transition-colors ${
                    selected ? "bg-black text-white" : "bg-[#F0F0F0] text-black/60"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 border-t border-black/10 pt-6 sm:flex-row sm:items-center">
        <button
          type="button"
          aria-label={saved ? t("favorites.remove") : t("favorites.add")}
          aria-pressed={saved}
          disabled={!favoritesReady || favoritePending}
          onClick={toggleFavorite}
          className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-black/10 disabled:opacity-50"
        >
          <Heart
            aria-hidden
            size={22}
            strokeWidth={1.75}
            className={saved ? "fill-[#FF3333] text-[#FF3333]" : "text-black"}
          />
        </button>
        <div className="flex h-[52px] w-full items-center justify-between rounded-full bg-[#F0F0F0] px-5 sm:w-[170px] sm:shrink-0">
          <button
            type="button"
            aria-label={t("product.decrease")}
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
            className="text-black"
          >
            <Minus size={20} strokeWidth={1.75} />
          </button>
          <span className="min-w-6 text-center text-base font-medium text-black">{quantity}</span>
          <button
            type="button"
            aria-label={t("product.increase")}
            onClick={() => setQuantity((current) => current + 1)}
            className="text-black"
          >
            <Plus size={20} strokeWidth={1.75} />
          </button>
        </div>
        <button
          onClick={addtoCart}
          type="button"
          disabled={addingToCart || !cartReady}
          className="h-[52px] w-full rounded-full bg-black text-base font-medium text-white disabled:cursor-not-allowed disabled:opacity-60 sm:flex-1 cursor-pointer"
        >
          {addingToCart ? t("product.addingToCart") : t("product.addToCart")}
        </button>
      </div>
    </div>
  );
}

export default ProductSummary;
