export type StoredCartLine = {
  productid: string;
  quantity: number;
  size: string;
  color: string;
};

export type CartWrite =
  | { type: "add" | "set"; line: StoredCartLine }
  | { type: "remove"; line: Pick<StoredCartLine, "productid" | "size" | "color"> };

export function sameCartLine(
  left: Pick<StoredCartLine, "productid" | "size" | "color">,
  right: Pick<StoredCartLine, "productid" | "size" | "color">,
) {
  return left.productid === right.productid && left.size === right.size && left.color === right.color;
}

export function storedCartLines(value: unknown): StoredCartLine[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const line = item as Partial<StoredCartLine>;
    if (typeof line.productid !== "string" || !line.productid) return [];
    const quantity = typeof line.quantity === "number" && Number.isFinite(line.quantity) ? line.quantity : 0;
    if (quantity <= 0) return [];
    return [{
      productid: line.productid,
      quantity,
      size: typeof line.size === "string" ? line.size : "",
      color: typeof line.color === "string" ? line.color : "",
    }];
  });
}

export function applyCartWrite(items: StoredCartLine[], write: CartWrite): StoredCartLine[] {
  const current = storedCartLines(items);
  if (write.type === "remove") {
    return current.filter((item) => !sameCartLine(item, write.line));
  }

  const quantity = write.line.quantity;
  if (!Number.isFinite(quantity)) return current;
  const index = current.findIndex((item) => sameCartLine(item, write.line));
  if (index === -1) {
    if (quantity <= 0) return current;
    return [...current, {
      productid: write.line.productid,
      quantity,
      size: write.line.size,
      color: write.line.color,
    }];
  }

  const nextQuantity = write.type === "add" ? current[index].quantity + quantity : quantity;
  if (nextQuantity <= 0) return current.filter((_, itemIndex) => itemIndex !== index);
  return current.map((item, itemIndex) => (
    itemIndex === index ? { ...item, quantity: nextQuantity } : item
  ));
}
