
const express = require("express");
const fs = require("fs");
const path = require("path");

require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = express();
const cors = require("cors");

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://react-native-shop-lilac.vercel.app",
  ],
}));
// Using Express

// Use body-parser to retrieve the raw body as a buffer
const bodyParser = require('body-parser');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;
const { initializeApp, cert, getApps } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");
const { getFirestore } = require("firebase-admin/firestore");

function loadServiceAccount() {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (typeof raw === "string" && raw.trim() !== "") {
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      throw new Error("FIREBASE_SERVICE_ACCOUNT must be valid service account JSON");
    }
    if (
      !parsed ||
      typeof parsed !== "object" ||
      typeof parsed.project_id !== "string" ||
      typeof parsed.client_email !== "string" ||
      typeof parsed.private_key !== "string"
    ) {
      throw new Error("FIREBASE_SERVICE_ACCOUNT is missing required service account fields");
    }
    return parsed;
  }

  if (process.env.VERCEL) {
    throw new Error("FIREBASE_SERVICE_ACCOUNT is required");
  }

  const keyPath = path.join(__dirname, "serviceAccountKey.json");
  if (!fs.existsSync(keyPath)) {
    throw new Error("Firebase Admin credentials are missing. Set FIREBASE_SERVICE_ACCOUNT or add serviceAccountKey.json.");
  }

  try {
    return JSON.parse(fs.readFileSync(keyPath, "utf8"));
  } catch {
    throw new Error("serviceAccountKey.json is not valid JSON");
  }
}

if (getApps().length === 0) {
  initializeApp({
    credential: cert(loadServiceAccount()),
  });
}

const db = getFirestore();
const { priceOrder } = require("./pricing");
const { itemsWithChargedPrice, storedOrderUnitPrice } = require("./orderItemPrice");

async function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (!match || !match[1].trim()) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const decoded = await getAuth().verifyIdToken(match[1].trim());
    req.user = { uid: decoded.uid };
    return next();
  } catch (error) {
    console.error("Auth error:", error);
    return res.status(401).json({ error: "Unauthorized" });
  }
}
app.post('/webhook', bodyParser.raw({type: 'application/json'}), async (request, response) => {
  const payload = request.body;
  const sig = request.headers['stripe-signature'];
  console.log("Webhook received!");
  let event;

  try {
    event = stripe.webhooks.constructEvent(payload, sig, endpointSecret);
    console.log("Event type:", event.type);
  } catch (err) {
    return response.status(400).send(`Webhook Error: ${err.message}`);
  }

 try {
  if (
    event.type === 'checkout.session.completed' ||
    event.type === 'checkout.session.async_payment_succeeded'
  ) {
    console.log(event.data.object,"evvvvvvvvvvvvvvvvvent");
  await fulfillCheckout(event.data.object, event.id);
  }

  return response.status(200).send("Webhook received");

} catch (error) {
  console.error("Webhook processing error:", error);
  return response.status(500).send("Webhook processing failed");
}

 
});

app.use(express.json());
app.post("/create-checkout-session", requireAuth, async (req, res) => {
  try {
    const { userId, items, shippingAddress } = parseCodOrder(req.body, req.user.uid);
    console.log(userId, shippingAddress, "stripe");
    const products = await loadOrderProducts(items);
    const quote = priceOrder(products);
    const orderRef = db.collection("orders").doc();

    await orderRef.set({
      userId,
      items: itemsWithChargedPrice(items, quote),
      shippingAddress,
      subtotal: quote.subtotal,
      discount: quote.discount,
      shipping: quote.shipping,
      total: quote.total,
      paymentMethod: "stripe",
      paymentStatus: "pending",
      status: "pending",
      createdAt: new Date(),
    });

    const session = await stripe.checkout.sessions.create({
      ui_mode: "embedded_page",
      line_items: quote.stripeLineItems,
      mode: "payment",
      return_url: `${frontendBaseUrl()}/return?session_id={CHECKOUT_SESSION_ID}`,
      metadata: {
        orderId: orderRef.id,
      },
    });

    if (typeof session.amount_total === "number" && session.amount_total !== quote.totalCents) {
      throw new Error("Charged amount does not match the order total");
    }

    res.send({
      clientSecret: session.client_secret,
    });
  } catch (error) {
    const status = error.status || 500;
    console.error("Stripe Checkout Error:", error);
    res.status(status).json({ error: error.message });
  }
});

function frontendBaseUrl() {
  const configured = typeof process.env.FRONTEND_URL === "string"
    ? process.env.FRONTEND_URL.trim().replace(/\/+$/, "")
    : "";
  if (configured) return configured;
  if (process.env.VERCEL) {
    throw codError(500, "FRONTEND_URL is required");
  }
  return "http://localhost:5173";
}

function codError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function requiredText(value, field) {
  if (typeof value !== "string" || value.trim() === "") {
    throw codError(400, `${field} is required`);
  }
  return value.trim();
}

function parseCodOrder(body, userId) {
  if (!body || typeof body !== "object") {
    throw codError(400, "Invalid order");
  }

  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 50) {
    throw codError(400, "Order items are required");
  }

  const items = body.items.map((item) => {
    if (!item || typeof item !== "object") {
      throw codError(400, "Invalid order item");
    }
    const quantity = item.quantity;
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      throw codError(400, "Invalid quantity");
    }
    return {
      productid: requiredText(item.productid, "productid"),
      quantity,
      size: typeof item.size === "string" ? item.size : "",
      color: typeof item.color === "string" ? item.color : "",
    };
  });

  const address = body.shippingAddress;
  if (!address || typeof address !== "object") {
    throw codError(400, "Shipping address is required");
  }

  return {
    userId,
    items,
    shippingAddress: {
      fullName: requiredText(address.fullName, "fullName"),
      mobile: requiredText(address.mobile, "mobile"),
      address: requiredText(address.address, "address"),
      city: requiredText(address.city, "city"),
      notes: typeof address.notes === "string" ? address.notes.trim() : "",
    },
  };
}

async function loadOrderProducts(items) {
  return Promise.all(items.map(async (item) => {
    const doc = await db.collection("products").doc(item.productid).get();
    if (!doc.exists) {
      throw codError(404, `Product not found: ${item.productid}`);
    }
    const data = doc.data() || {};
    return {
      id: item.productid,
      name: typeof data.name === "string" ? data.name : "",
      description: typeof data.description === "string" ? data.description : "",
      price: data.price,
      discountPrice: data.discountPrice,
      isOnSale: data.isOnSale === true,
      quantity: item.quantity,
    };
  }));
}

app.post("/create-cod-order", requireAuth, async (req, res) => {
  try {
    const { userId, items, shippingAddress } = parseCodOrder(req.body, req.user.uid);
    const products = await loadOrderProducts(items);
    const quote = priceOrder(products);
    const orderRef = db.collection("orders").doc();

    await orderRef.set({
      userId,
      items: itemsWithChargedPrice(items, quote),
      shippingAddress,
      subtotal: quote.subtotal,
      discount: quote.discount,
      shipping: quote.shipping,
      total: quote.total,
      paymentMethod: "cod",
      paymentStatus: "pending",
      status: "pending",
      createdAt: new Date(),
    });

    res.status(201).json({ orderId: orderRef.id });
  } catch (error) {
    const status = error.status || 500;
    console.error("COD order error:", error);
    res.status(status).json({ error: error.message });
  }
});

function serializeTimestamp(value) {
  if (!value) return null;
  if (typeof value.toDate === "function") return value.toDate().toISOString();
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string") return value;
  return null;
}

function timestampMillis(value) {
  if (!value) return 0;
  if (typeof value.toMillis === "function") return value.toMillis();
  if (value instanceof Date) return value.getTime();
  if (typeof value === "string") {
    const parsed = Date.parse(value);
    return Number.isNaN(parsed) ? 0 : parsed;
  }
  return 0;
}

function money(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

app.get("/orders", requireAuth, async (req, res) => {
  try {
    const userId = req.user.uid;
    const snapshot = await db.collection("orders").where("userId", "==", userId).get();
    const records = snapshot.docs
      .map((doc) => ({ id: doc.id, ...doc.data() }))
      .sort((a, b) => timestampMillis(b.createdAt) - timestampMillis(a.createdAt));

    const productIds = [...new Set(
      records.flatMap((order) => (
        Array.isArray(order.items)
          ? order.items.map((item) => item?.productid).filter((id) => typeof id === "string" && id !== "")
          : []
      ))
    )];
    const productDocs = productIds.length
      ? await db.getAll(...productIds.map((id) => db.collection("products").doc(id)))
      : [];
    const products = new Map(
      productDocs.filter((doc) => doc.exists).map((doc) => [doc.id, doc.data()])
    );

    const orders = records.map((order) => {
      const address = order.shippingAddress && typeof order.shippingAddress === "object"
        ? order.shippingAddress
        : {};
      const items = Array.isArray(order.items) ? order.items : [];

      return {
        id: order.id,
        customer: {
          userId: order.userId,
          fullName: typeof address.fullName === "string" ? address.fullName : "",
          mobile: typeof address.mobile === "string" ? address.mobile : "",
          address: typeof address.address === "string" ? address.address : "",
          city: typeof address.city === "string" ? address.city : "",
          notes: typeof address.notes === "string" ? address.notes : "",
        },
        items: items.flatMap((item) => {
          if (!item || typeof item !== "object" || typeof item.productid !== "string") return [];
          const product = products.get(item.productid);
          return [{
            productid: item.productid,
            name: typeof product?.name === "string" ? product.name : "",
            imageUrl: typeof product?.imageUrl === "string" ? product.imageUrl : "",
            quantity: Number.isInteger(item.quantity) ? item.quantity : 0,
            size: typeof item.size === "string" ? item.size : "",
            color: typeof item.color === "string" ? item.color : "",
            price: storedOrderUnitPrice(item),
          }];
        }),
        subtotal: money(order.subtotal),
        discount: money(order.discount),
        shipping: money(order.shipping),
        total: money(order.total),
        paymentMethod: order.paymentMethod === "cod" ? "cod" : "stripe",
        paymentStatus: typeof order.paymentStatus === "string" ? order.paymentStatus : "pending",
        status: typeof order.status === "string" ? order.status : "pending",
        createdAt: serializeTimestamp(order.createdAt),
      };
    });

    res.json({ orders });
  } catch (error) {
    const status = error.status || 500;
    console.error("Fetch orders error:", error);
    res.status(status).json({ error: error.message });
  }
});
async function fulfillCheckout(checkoutSession, eventId) {

  // Check if this event was received before
  const eventRef = db.collection("webhookEvents").doc(eventId);

  const eventDoc = await eventRef.get();

  if (eventDoc.exists) {
    console.log("Event already processed");
    return;
  }

  const orderId = checkoutSession.metadata.orderId;
  const orderRef = db.collection("orders").doc(orderId);

  if (checkoutSession.payment_status !== "paid") {
    console.log("Payment is not completed");
    return;
  }

  await orderRef.update({
    status: "processing",
    paymentStatus: "paid",
    stripeSessionId: checkoutSession.id,
  });

  // Save event ID in Firebase
  await eventRef.set({
    processedAt: new Date(),
  });

  console.log("Event processed successfully");
}
// Use the secret provided by Stripe CLI for local testing
// or your webhook endpoint's secret.

app.get("/order-status/:sessionId", requireAuth, async (req, res) => {
  const ordersSnapshot = await db
    .collection("orders")
    .where("stripeSessionId", "==", req.params.sessionId)
    .limit(1)
    .get();

  if (ordersSnapshot.empty) {
    return res.status(404).json({ error: "Order not found" });
  }

  const order = ordersSnapshot.docs[0].data();
  if (order.userId !== req.user.uid) {
    return res.status(404).json({ error: "Order not found" });
  }

  res.json({
    status: order.status,
    paymentStatus: order.paymentStatus || "pending",
  });
});

module.exports = app;

if (!process.env.VERCEL) {
  app.listen(5000, () => {
    console.log("Server running on port 5000");
  });
}
