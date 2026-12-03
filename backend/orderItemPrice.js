function chargedUnitPrice(quote, index) {
  const lineItems = quote && Array.isArray(quote.stripeLineItems) ? quote.stripeLineItems : [];
  const line = lineItems[index];
  const unitAmount = line && line.price_data ? line.price_data.unit_amount : undefined;
  if (!Number.isInteger(unitAmount) || unitAmount < 0) {
    const error = new Error("Charged unit price is unavailable");
    error.status = 500;
    throw error;
  }
  return unitAmount / 100;
}

function itemsWithChargedPrice(items, quote) {
  return items.map((item, index) => ({
    ...item,
    price: chargedUnitPrice(quote, index),
  }));
}

function storedOrderUnitPrice(item) {
  if (!item || typeof item !== "object") return null;
  return typeof item.price === "number" && Number.isFinite(item.price) ? item.price : null;
}

module.exports = {
  itemsWithChargedPrice,
  storedOrderUnitPrice,
};
