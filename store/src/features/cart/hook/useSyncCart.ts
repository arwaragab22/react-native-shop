import { useEffect, useSyncExternalStore } from "react";
import { useSelector } from "react-redux";
import { doc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { setCart, type CartState } from "@/store/cart/cartSlice";
import { getCartdata } from "@/store/cart/service/getCart";
import { useAppDispatch, type RootState } from "@/store/store";
import type { AuthUser } from "@/store/Types";

type SyncStatus = {
  ready: boolean;
  error: boolean;
};

let syncVersion = 0;
let status: SyncStatus = { ready: false, error: false };
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function setStatus(next: SyncStatus) {
  status = next;
  emit();
}

export function beginCartMutation() {
  syncVersion += 1;
}

export function asCartLines(value: unknown): CartState[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const line = item as Partial<CartState>;
    if (typeof line.productid !== "string" || !line.productid) return [];
    return [{
      productid: line.productid,
      quantity: typeof line.quantity === "number" && line.quantity > 0 ? line.quantity : 1,
      size: typeof line.size === "string" ? line.size : "",
      color: typeof line.color === "string" ? line.color : "",
    }];
  });
}

function sameLine(left: Pick<CartState, "productid" | "size" | "color">, right: Pick<CartState, "productid" | "size" | "color">) {
  return left.productid === right.productid && left.size === right.size && left.color === right.color;
}

function mergeLines(remote: CartState[], guest: CartState[]) {
  const merged = remote.map((line) => ({ ...line }));
  for (const line of guest) {
    const existing = merged.find((item) => sameLine(item, line));
    if (existing) existing.quantity += line.quantity;
    else merged.push({ ...line });
  }
  return merged;
}

function readGuestCart() {
  try {
    return asCartLines(JSON.parse(localStorage.getItem("Cart") ?? "[]"));
  } catch {
    return [];
  }
}

let loadTask: { key: string; version: number; promise: Promise<CartState[]> } | null = null;

function loadCart(user: AuthUser | null, version: number) {
  const key = user?.uid ?? "";
  if (loadTask?.key === key && loadTask.version === version) return loadTask.promise;

  const promise = (async () => {
    if (!user) return readGuestCart();

    const remote = asCartLines(await getCartdata(user));
    const guest = readGuestCart();
    if (guest.length === 0) return remote;

    const merged = mergeLines(remote, guest);
    if (version !== syncVersion) return merged;
    await setDoc(doc(db, "carts", user.uid), { userId: user.uid, items: merged });
    if (version !== syncVersion) return merged;
    localStorage.removeItem("Cart");
    return merged;
  })();

  loadTask = { key, version, promise };
  promise.finally(() => {
    if (loadTask?.promise === promise) loadTask = null;
  });
  return promise;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useCartSyncState() {
  const authReady = useSelector((state: RootState) => state.auth.authInitialized);
  const snapshot = useSyncExternalStore(subscribe, () => status);
  return { ...snapshot, authReady };
}

export function useSyncCart() {
  const dispatch = useAppDispatch();
  const { authInitialized, user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (!authInitialized) return;
    const version = ++syncVersion;
    let cancelled = false;
    setStatus({ ready: false, error: false });

    async function run() {
      try {
        const lines = await loadCart(user, version);
        if (cancelled || version !== syncVersion) return;
        dispatch(setCart(lines));
        setStatus({ ready: true, error: false });
      } catch {
        if (!cancelled && version === syncVersion) setStatus({ ready: true, error: true });
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [authInitialized, user, dispatch]);
}
