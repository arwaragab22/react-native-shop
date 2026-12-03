import { getAuth, onAuthStateChanged } from "firebase/auth";
import { beginCartMutation } from "@/features/cart/hook/useSyncCart";
import { type StoredCartLine } from "@/store/cart/cartLines";
import { debaunce } from "../hooks/debaunce";
import { enqueueGuestCart } from "./guestCart";

export type CartItem = StoredCartLine & {
    mode?: "add" | "set"
}

const handelToCartDebaunce = debaunce();

function storedLine(product: CartItem): StoredCartLine {
    return {
        productid: product.productid,
        quantity: product.quantity,
        size: product.size,
        color: product.color,
    };
}

function withCurrentUser(action: (userId: string | null) => Promise<void>) {
    const auth = getAuth();
    return new Promise<void>((resolve, reject) => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            unsubscribe();
            try {
                await action(user?.uid ?? null);
                resolve();
            } catch (error) {
                reject(error);
            }
        }, reject);
    });
}

export function handleAddToCart(product: CartItem) {
    beginCartMutation();
    const mode = product.mode === "add" ? "add" : "set";
    const line = storedLine(product);
    return withCurrentUser(async (userId) => {
        if (userId) {
            await handelToCartDebaunce.setLine(userId, line, mode);
            return;
        }
        await enqueueGuestCart({ type: mode, line });
    });
}

export function removeCartItem(product: Pick<CartItem, "productid" | "size" | "color">) {
    beginCartMutation();
    return withCurrentUser(async (userId) => {
        if (userId) {
            await handelToCartDebaunce.removeLine(userId, product);
            return;
        }
        await enqueueGuestCart({ type: "remove", line: product });
    });
}
