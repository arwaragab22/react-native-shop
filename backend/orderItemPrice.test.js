const test = require("node:test");
const assert = require("node:assert/strict");
const { priceOrder } = require("./pricing");
const { itemsWithChargedPrice, storedOrderUnitPrice } = require("./orderItemPrice");

function product(overrides) {
  return {
    id: "product-1",
    name: "Sample",
    description: "A product",
    quantity: 1,
    isOnSale: false,
    price: 36,
    ...overrides,
  };
}

test("checkout stores the charged unit price, including a discounted price", () => {
  const lines = [
    product({
      id: "sale",
      name: "Socks",
      price: 22,
      isOnSale: true,
      discountPrice: 19.8,
      quantity: 2,
    }),
    product({ id: "regular", name: "Tee", price: 36, quantity: 1 }),
  ];
  const quote = priceOrder(lines);
  const saved = itemsWithChargedPrice(
    [
      { productid: "sale", quantity: 2, size: "M", color: "Black", price: 0.01 },
      { productid: "regular", quantity: 1, size: "S", color: "Navy", price: 1 },
    ],
    quote,
  );

  assert.equal(saved[0].price, 19.8);
  assert.notEqual(saved[0].price, 22);
  assert.equal(saved[1].price, 36);
  assert.equal(saved[0].price * saved[0].quantity + saved[1].price * saved[1].quantity, quote.subtotal);
});

test("order display uses the stored checkout price and ignores the current catalog", () => {
  const currentCatalog = { price: 80, isOnSale: true, discountPrice: 10 };
  assert.equal(storedOrderUnitPrice({ productid: "sale", price: 19.8 }), 19.8);
  assert.notEqual(storedOrderUnitPrice({ productid: "sale", price: 19.8 }), currentCatalog.price);
  assert.notEqual(storedOrderUnitPrice({ productid: "sale", price: 19.8 }), currentCatalog.discountPrice);
  assert.equal(storedOrderUnitPrice({ productid: "old-order", quantity: 1 }), null);
  assert.equal(storedOrderUnitPrice({ price: Number.NaN }), null);
  assert.equal(storedOrderUnitPrice(null), null);
});
