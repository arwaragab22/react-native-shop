import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { colorFilters, colorQueryValue, colorsMatch } from "../src/components/shop/filters/data.ts";
import { productColorHex } from "../src/components/productDetails/productColors.ts";
import { priceInRange, sellingPrice } from "../src/lib/sellingPrice.ts";
import { applyCartWrite } from "../src/store/cart/cartLines.ts";
import cartReducer, { addToCart, increaseCartLine } from "../src/store/cart/cartSlice.ts";

const memory = new Map<string, string>();
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: {
    getItem: (key: string) => memory.get(key) ?? null,
    setItem: (key: string, value: string) => {
      memory.set(key, value);
    },
    removeItem: (key: string) => {
      memory.delete(key);
    },
    clear: () => {
      memory.clear();
    },
  },
});

const { enqueueGuestCart } = await import("../src/store/cart/service/guestCart.ts");

function catalogColors() {
  const text = readFileSync(new URL("./catalog.mjs", import.meta.url), "utf8");
  const colors = new Set<string>();
  const re = /\["(?:[^"\\]|\\.)*"\s*,\s*"(?:[^"\\]|\\.)*"\s*,\s*[\d.]+\s*,\s*[\d.]+\s*,\s*"(?:[^"\\]|\\.)*"\s*,\s*"(?:[^"\\]|\\.)*"\s*,\s*\[([^\]]+)\]/g;
  for (const match of text.matchAll(re)) {
    for (const color of match[1].matchAll(/"([^"]+)"/g)) colors.add(color[1]);
  }
  return [...colors].sort((left, right) => left.localeCompare(right));
}

test("color filters are exactly the colors used by catalog products", () => {
  const catalog = catalogColors();
  const shown = colorFilters.map((color) => color.value);
  assert.deepEqual([...shown].sort((left, right) => left.localeCompare(right)), catalog);
  assert.equal(new Set(shown).size, shown.length);
  for (const color of shown) {
    assert.notEqual(productColorHex(color), "#D9D9D9");
    assert.equal(colorQueryValue(color.toLowerCase()), color);
    assert.equal(colorQueryValue(`  ${color.replace(" ", "   ")} `), color);
    assert.equal(colorsMatch(color.toUpperCase(), color), true);
  }
  for (const missing of ["Yellow", "Orange", "Cyan", "Purple", "Pink"]) {
    assert.equal(shown.includes(missing), false);
  }
  assert.equal(colorQueryValue("#000000"), "Black");
  assert.equal(colorQueryValue("#F50606"), "Red");
  assert.equal(colorsMatch("  black ", "Black"), true);
  assert.equal(colorsMatch("Black", "Black Band"), false);
});

test("selling price uses a valid discount and otherwise the list price", () => {
  assert.equal(sellingPrice({ price: 80, isOnSale: true, discountPrice: 20 }), 20);
  assert.equal(priceInRange({ price: 80, isOnSale: true, discountPrice: 20 }, 0, 50), true);
  assert.equal(priceInRange({ price: 80, isOnSale: false, discountPrice: 20 }, 0, 50), false);
  assert.equal(sellingPrice({ price: 40, isOnSale: true, discountPrice: 0 }), 40);
  assert.equal(sellingPrice({ price: 40, isOnSale: true, discountPrice: null }), 40);
  assert.equal(sellingPrice({ price: 40, isOnSale: true }), 40);
  assert.equal(sellingPrice({ price: 40, isOnSale: true, discountPrice: Number.NaN }), 40);
  assert.equal(priceInRange({ price: 30 }, 0, 50), true);
  assert.equal(priceInRange({ price: Number.NaN, isOnSale: true, discountPrice: 10 }, 0, 50), true);
  assert.equal(priceInRange({ price: Number.NaN }, 0, 50), false);
});

test("cart additions accumulate and absolute updates keep the other lines", () => {
  const start = [
    { productid: "tee", quantity: 1, size: "M", color: "Black" },
    { productid: "shirt", quantity: 2, size: "S", color: "Navy" },
  ];
  const once = applyCartWrite(start, { type: "add", line: { productid: "tee", quantity: 1, size: "M", color: "Black" } });
  const twice = applyCartWrite(once, { type: "add", line: { productid: "tee", quantity: 1, size: "M", color: "Black" } });
  assert.equal(twice.find((line) => line.productid === "tee")?.quantity, 3);
  assert.equal(twice.find((line) => line.productid === "shirt")?.quantity, 2);

  const replaced = applyCartWrite(twice, { type: "set", line: { productid: "tee", quantity: 5, size: "M", color: "Black" } });
  assert.equal(replaced.find((line) => line.productid === "tee")?.quantity, 5);
  assert.equal(replaced.length, 2);

  const removed = applyCartWrite(replaced, { type: "remove", line: { productid: "tee", size: "M", color: "Black" } });
  assert.deepEqual(removed, [{ productid: "shirt", quantity: 2, size: "S", color: "Navy" }]);
});

test("queued guest cart writes do not lose quick additions", async () => {
  memory.clear();
  localStorage.setItem("Cart", JSON.stringify([
    { productid: "tee", quantity: 1, size: "M", color: "Black" },
    { productid: "shirt", quantity: 2, size: "S", color: "Navy" },
  ]));
  await Promise.all([
    enqueueGuestCart({ type: "add", line: { productid: "tee", quantity: 1, size: "M", color: "Black" } }),
    enqueueGuestCart({ type: "add", line: { productid: "tee", quantity: 2, size: "M", color: "Black" } }),
  ]);
  const stored = JSON.parse(localStorage.getItem("Cart") ?? "[]") as { productid: string; quantity: number }[];
  assert.equal(stored.find((line) => line.productid === "tee")?.quantity, 4);
  assert.equal(stored.find((line) => line.productid === "shirt")?.quantity, 2);

  await enqueueGuestCart({ type: "set", line: { productid: "tee", quantity: 5, size: "M", color: "Black" } });
  const afterSet = JSON.parse(localStorage.getItem("Cart") ?? "[]") as { productid: string; quantity: number }[];
  assert.equal(afterSet.find((line) => line.productid === "tee")?.quantity, 5);
  assert.equal(afterSet.length, 2);
});

test("redux cart increments from the current state", () => {
  let state = cartReducer(undefined, { type: "init" });
  const tee = { productid: "tee", quantity: 1, size: "M", color: "Black" };
  state = cartReducer(state, increaseCartLine(tee));
  state = cartReducer(state, increaseCartLine(tee));
  state = cartReducer(state, increaseCartLine({ productid: "shirt", quantity: 1, size: "S", color: "Navy" }));
  assert.equal(state.find((line) => line.productid === "tee")?.quantity, 2);
  assert.equal(state.length, 2);
  state = cartReducer(state, addToCart({ ...tee, quantity: 5 }));
  assert.equal(state.find((line) => line.productid === "tee")?.quantity, 5);
  assert.equal(state.find((line) => line.productid === "shirt")?.quantity, 1);
});
