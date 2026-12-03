import { applyCartWrite, storedCartLines, type CartWrite } from "../cartLines";

let guestQueue: Promise<void> = Promise.resolve();

function readGuestCart() {
  try {
    return storedCartLines(JSON.parse(localStorage.getItem("Cart") ?? "[]"));
  } catch {
    return [];
  }
}

export function enqueueGuestCart(write: CartWrite) {
  const run = guestQueue.then(() => {
    localStorage.setItem("Cart", JSON.stringify(applyCartWrite(readGuestCart(), write)));
  });
  guestQueue = run.then(() => undefined, () => undefined);
  return run;
}
