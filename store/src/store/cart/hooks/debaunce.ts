import { db } from "@/lib/firebase";
import { applyCartWrite, type CartWrite, type StoredCartLine } from "@/store/cart/cartLines";
import { doc, runTransaction } from "firebase/firestore";

type CartOp = CartWrite;

type Waiter = {
    resolve: () => void
    reject: (reason: unknown) => void
}

async function writeOps(userId: string, batch: CartOp[]) {
    const cartRef = doc(db, "carts", userId);
    await runTransaction(db, async (transaction) => {
        const snap = await transaction.get(cartRef);
        let items = snap.exists() && Array.isArray(snap.data().items) ? snap.data().items : [];
        for (const op of batch) {
            items = applyCartWrite(items, op);
        }
        transaction.set(cartRef, { userId, items });
    });
}

export function debaunce() {
    let timer: ReturnType<typeof setTimeout> | undefined
    let ops: CartOp[] = []
    let waiters: Waiter[] = []
    let chain: Promise<void> = Promise.resolve()

    function enqueue(userId: string, op: CartOp) {
        ops.push(op)
        return new Promise<void>((resolve, reject) => {
            waiters.push({ resolve, reject })
            clearTimeout(timer)
            timer = setTimeout(() => {
                const batch = ops
                const pending = waiters
                ops = []
                waiters = []
                chain = chain
                    .catch(() => undefined)
                    .then(() => writeOps(userId, batch))
                    .then(
                        () => pending.forEach((waiter) => waiter.resolve()),
                        (error) => pending.forEach((waiter) => waiter.reject(error)),
                    )
            }, 100)
        })
    }

    return {
        setLine(userId: string, product: StoredCartLine, mode: "add" | "set" = "set") {
            return enqueue(userId, { type: mode, line: product })
        },
        removeLine(userId: string, product: Pick<StoredCartLine, "productid" | "size" | "color">) {
            return enqueue(userId, { type: "remove", line: product })
        },
    }
}
