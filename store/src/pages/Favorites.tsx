import EmptyFavorites from "@/components/favorites/EmptyFavorites";
import FavoriteItem from "@/components/favorites/FavoriteItem";
import { useCart } from "@/features/cart/hook/useCart";
import { beginFavoriteMutation, useSyncFavorites } from "@/features/favorites/hook/useFavorites";
import { beginCartMutation, useCartSyncState } from "@/features/cart/hook/useSyncCart";
import { sellingPrice } from "@/lib/sellingPrice";
import { increaseCartLine } from "@/store/cart/cartSlice";
import { handleAddToCart } from "@/store/cart/service/cartservice";
import { removeFromFavorites } from "@/store/favorites/favoritesSlice";
import { removeFavoriteItem } from "@/store/favorites/service/favoritesservice";
import { useAppDispatch, useAppSelector } from "@/store/store";
import type { Product } from "@/store/Types";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

function unitPrice(product: Product) {
  return sellingPrice(product) ?? product.price;
}

export default function Favorites() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { ready, error: favoritesError, authReady } = useSyncFavorites();
  const { ready: cartReady } = useCartSyncState();
  const lines = useAppSelector((state) => state.favorites);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const productIds = useMemo(() => lines.map((line) => line.productid), [lines]);
  const { data, isLoading, isError } = useCart(productIds);

  const items = useMemo(() => {
    const products = (data ?? []) as Product[];
    return lines.flatMap((line) => {
      const product = products.find((entry) => entry.id === line.productid);
      if (!product) return [];
      return [{
        product,
        name: product.name,
        imageUrl: product.imageUrl,
        href: `/productdetails/${product.name}/${product.id}`,
        unitPrice: unitPrice(product),
      }];
    });
  }, [lines, data]);

  const loading = !authReady || !ready || (productIds.length > 0 && isLoading && items.length === 0);
  const failed = favoritesError || isError;

  async function addProductToCart(product: Product) {
    if (!cartReady) return;
    const size = product.size?.[0] ?? "";
    const color = product.color?.[0] ?? "";
    setPendingId(product.id);
    try {
      const line = {
        productid: product.id,
        quantity: 1,
        size,
        color,
      };
      beginCartMutation();
      dispatch(increaseCartLine(line));
      await handleAddToCart({ ...line, mode: "add" });
      toast.success(t("product.addToCartSuccess", { name: product.name }));
    } catch {
      toast.error(t("product.addToCartError", { name: product.name }));
    } finally {
      setPendingId(null);
    }
  }

  async function removeProduct(productId: string, name: string) {
    setPendingId(productId);
    beginFavoriteMutation();
    try {
      await removeFavoriteItem({ productid: productId });
      dispatch(removeFromFavorites({ productid: productId }));
      toast.success(t("favorites.removed", { name }));
    } catch {
      toast.error(t("favorites.updateError", { name }));
    } finally {
      setPendingId(null);
    }
  }

  return (
    <div className="min-h-full bg-white">
      <div className="mx-auto w-full max-w-[1240px] px-4 pb-20 pt-2 xl:px-0">
        <h1 className="font-display text-[32px] font-bold uppercase leading-none text-black sm:text-[40px]">
          {t("favorites.title")}
        </h1>

        {loading ? (
          <div className="mt-6 flex flex-col gap-5" aria-hidden>
            {Array.from({ length: 2 }, (_, index) => (
              <div key={index} className="h-[140px] animate-pulse rounded-[20px] bg-[#F0F0F0] sm:h-[172px]" />
            ))}
          </div>
        ) : failed ? (
          <p className="py-16 text-center text-base text-red-600">{t("favorites.loadError")}</p>
        ) : items.length === 0 ? (
          <EmptyFavorites />
        ) : (
          <div className="mt-5 flex min-w-0 flex-col gap-4 sm:gap-5 lg:mt-6">
            {items.map((item) => (
              <FavoriteItem
                key={item.product.id}
                name={item.name}
                imageUrl={item.imageUrl}
                href={item.href}
                price={item.unitPrice}
                busy={pendingId === item.product.id}
                onAddToCart={() => addProductToCart(item.product)}
                onRemove={() => removeProduct(item.product.id, item.name)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
