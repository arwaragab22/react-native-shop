const SHIPPING_CENTS = 1500;

function pricingError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function isMoney(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function chargedUnitPrice(product) {
  if (product && product.isOnSale === true && isMoney(product.discountPrice)) {
    return product.discountPrice;
  }
  if (!product || !isMoney(product.price)) {
    const id = product && product.id ? product.id : "";
    throw pricingError(500, `Product price is unavailable: ${id}`);
  }
  return product.price;
}

function toCents(amount) {
  return Math.round(amount * 100);
}

function fromCents(cents) {
  return cents / 100;
}

function stripeChargeCents(lineItems) {
  return lineItems.reduce(
    (sum, item) => sum + item.price_data.unit_amount * item.quantity,
    0,
  );
}

function priceOrder(lines) {
  if (!Array.isArray(lines) || lines.length === 0) {
    throw pricingError(400, "Order items are required");
  }

  const priced = lines.map((line) => {
    const quantity = line && line.quantity;
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      throw pricingError(400, "Invalid quantity");
    }
    const unitCents = toCents(chargedUnitPrice(line));
    return {
      name: typeof line.name === "string" && line.name ? line.name : "Product",
      description: typeof line.description === "string" ? line.description : "",
      quantity,
      unitCents,
      lineCents: unitCents * quantity,
    };
  });

  const subtotalCents = priced.reduce((sum, line) => sum + line.lineCents, 0);
  const discountCents = 0;
  const totalCents = subtotalCents + SHIPPING_CENTS;
  const stripeLineItems = [
    ...priced.map((line) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: line.name,
          description: line.description,
        },
        unit_amount: line.unitCents,
      },
      quantity: line.quantity,
    })),
    {
      price_data: {
        currency: "usd",
        product_data: { name: "Shipping" },
        unit_amount: SHIPPING_CENTS,
      },
      quantity: 1,
    },
  ];

  if (stripeChargeCents(stripeLineItems) !== totalCents) {
    throw pricingError(500, "Order total does not match the charge");
  }

  return {
    subtotal: fromCents(subtotalCents),
    discount: fromCents(discountCents),
    shipping: fromCents(SHIPPING_CENTS),
    total: fromCents(totalCents),
    totalCents,
    stripeLineItems,
  };
}

module.exports = {
  SHIPPING_CENTS,
  chargedUnitPrice,
  priceOrder,
  stripeChargeCents,
};
