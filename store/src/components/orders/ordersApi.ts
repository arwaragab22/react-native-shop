import { API_URL } from "@/lib/api";
import { getAuthToken } from "@/lib/firebase";

export type OrderItem = {
  productid: string;
  name: string;
  imageUrl: string;
  quantity: number;
  size: string;
  color: string;
  price: number | null;
};

export type OrderCustomer = {
  userId: string;
  fullName: string;
  mobile: string;
  address: string;
  city: string;
  notes: string;
};

export type Order = {
  id: string;
  customer: OrderCustomer;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  status: string;
  createdAt: string | null;
};

export function orderWasPlaced(order: Order) {
  if (order.paymentMethod === "cod") return true;
  return order.paymentStatus === "paid";
}

const ORDERS_URL = `${API_URL}/orders`;

function asText(value: unknown) {
  return typeof value === "string" ? value : "";
}

function asMoney(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function asOrder(value: unknown): Order | null {
  if (!value || typeof value !== "object") return null;
  const order = value as Partial<Order>;
  if (typeof order.id !== "string" || !order.id) return null;
  const customer = order.customer;
  if (!customer || typeof customer !== "object") return null;

  const items = Array.isArray(order.items)
    ? order.items.flatMap((item) => {
        if (!item || typeof item !== "object") return [];
        const line = item as Partial<OrderItem>;
        if (typeof line.productid !== "string" || !line.productid) return [];
        return [{
          productid: line.productid,
          name: asText(line.name),
          imageUrl: asText(line.imageUrl),
          quantity: typeof line.quantity === "number" && line.quantity > 0 ? line.quantity : 0,
          size: asText(line.size),
          color: asText(line.color),
          price: typeof line.price === "number" && Number.isFinite(line.price) ? line.price : null,
        }];
      })
    : [];

  return {
    id: order.id,
    customer: {
      userId: asText(customer.userId),
      fullName: asText(customer.fullName),
      mobile: asText(customer.mobile),
      address: asText(customer.address),
      city: asText(customer.city),
      notes: asText(customer.notes),
    },
    items,
    subtotal: asMoney(order.subtotal),
    discount: asMoney(order.discount),
    shipping: asMoney(order.shipping),
    total: asMoney(order.total),
    paymentMethod: asText(order.paymentMethod) || "stripe",
    paymentStatus: asText(order.paymentStatus) || "pending",
    status: asText(order.status) || "pending",
    createdAt: typeof order.createdAt === "string" ? order.createdAt : null,
  };
}

export async function fetchOrdersRequest(): Promise<Order[]> {
  const token = await getAuthToken();
  const response = await fetch(ORDERS_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json().catch(() => ({}));
  if (response.status === 401) {
    throw new Error("Could not load orders");
  }
  if (!response.ok || !data || !Array.isArray(data.orders)) {
    const message = typeof data?.error === "string" ? data.error : "Could not load orders";
    throw new Error(message);
  }
  return data.orders.flatMap((order: unknown) => {
    const parsed = asOrder(order);
    return parsed ? [parsed] : [];
  });
}
