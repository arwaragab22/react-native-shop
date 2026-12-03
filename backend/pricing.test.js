const test = require("node:test");
const assert = require("node:assert/strict");
const { priceOrder, stripeChargeCents } = require("./pricing");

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

function expectCharge(quote) {
  assert.equal(quote.discount, 0);
  assert.equal(quote.shipping, 15);
  assert.equal(quote.totalCents, stripeChargeCents(quote.stripeLineItems));
  assert.equal(quote.total, quote.totalCents / 100);
  assert.equal(quote.subtotal + quote.shipping, quote.total);
  const shipping = quote.stripeLineItems[quote.stripeLineItems.length - 1];
  assert.equal(shipping.price_data.unit_amount, 1500);
  assert.equal(shipping.quantity, 1);
}

test("regular-price product keeps its list price and adds shipping", () => {
  const quote = priceOrder([product({ price: 36, quantity: 2, clientPrice: 1, total: 1 })]);

  expectCharge(quote);
  assert.equal(quote.stripeLineItems[0].price_data.unit_amount, 3600);
  assert.equal(quote.subtotal, 72);
  assert.equal(quote.total, 87);
  assert.notEqual(quote.total, 72 * 0.8 + 15);
});

test("sale products use discountPrice for 10, 15, 20, 25, and 30 percent", () => {
  const cases = [
    { price: 22, discountPrice: 19.8, percent: 10, quantity: 1, unitCents: 1980, totalCents: 3480 },
    { price: 38, discountPrice: 32.3, percent: 15, quantity: 2, unitCents: 3230, totalCents: 7960 },
    { price: 84, discountPrice: 67.2, percent: 20, quantity: 1, unitCents: 6720, totalCents: 8220 },
    { price: 44, discountPrice: 33, percent: 25, quantity: 1, unitCents: 3300, totalCents: 4800 },
    { price: 110, discountPrice: 77, percent: 30, quantity: 1, unitCents: 7700, totalCents: 9200 },
  ];

  for (const entry of cases) {
    const quote = priceOrder([
      product({
        price: entry.price,
        isOnSale: true,
        discountPrice: entry.discountPrice,
        discountPercentage: entry.percent,
        quantity: entry.quantity,
        clientPrice: 0.01,
      }),
    ]);

    expectCharge(quote);
    assert.equal(quote.stripeLineItems[0].price_data.unit_amount, entry.unitCents);
    assert.equal(quote.totalCents, entry.totalCents);
    assert.notEqual(quote.totalCents, Math.round(entry.price * entry.quantity * 100) + 1500);
  }
});

test("cash on delivery and Stripe use the same total for a mixed cart", () => {
  const lines = [
    product({ id: "regular", name: "Tee", price: 36, quantity: 1 }),
    product({
      id: "sale-10",
      name: "Socks",
      price: 22,
      isOnSale: true,
      discountPrice: 19.8,
      quantity: 2,
    }),
    product({
      id: "sale-30",
      name: "Blouse",
      price: 110,
      isOnSale: true,
      discountPrice: 77,
      quantity: 1,
    }),
  ];

  const cod = priceOrder(lines);
  const stripe = priceOrder(lines);

  expectCharge(cod);
  expectCharge(stripe);
  assert.deepEqual(cod, stripe);
  assert.equal(cod.subtotal, 36 + 19.8 * 2 + 77);
  assert.equal(cod.totalCents, 3600 + 1980 * 2 + 7700 + 1500);
});

test("a sale flag without a usable discountPrice charges the regular price", () => {
  const quote = priceOrder([
    product({ price: 40, isOnSale: true, discountPrice: null, quantity: 1 }),
  ]);

  expectCharge(quote);
  assert.equal(quote.stripeLineItems[0].price_data.unit_amount, 4000);
  assert.equal(quote.total, 55);
});

test("discountPrice is ignored when the product is not on sale", () => {
  const quote = priceOrder([
    product({ price: 40, isOnSale: false, discountPrice: 10, quantity: 1 }),
  ]);

  expectCharge(quote);
  assert.equal(quote.subtotal, 40);
  assert.equal(quote.total, 55);
});
