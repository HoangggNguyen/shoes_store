// Order lifecycle rules. Pure module (no imports) so it is unit-tested and shared with the admin UI.

export const ORDER_STATUSES = ["new", "confirmed", "shipping", "completed", "cancelled"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const STATUS_LABELS: Record<OrderStatus, string> = {
  new: "Mới", confirmed: "Đã xác nhận", shipping: "Đang giao", completed: "Hoàn tất", cancelled: "Đã hủy",
};

const NEXT: Record<OrderStatus, readonly OrderStatus[]> = {
  new: ["confirmed", "cancelled"],
  confirmed: ["shipping", "cancelled"],
  shipping: ["completed", "cancelled"],
  completed: [],
  cancelled: [],
};

export const allowedNext = (from: OrderStatus): readonly OrderStatus[] => NEXT[from];
export const canTransition = (from: OrderStatus, to: OrderStatus): boolean => NEXT[from].includes(to);

export type StockEffect = "deduct" | "restore" | "none";

/** Signed stock change per variant for a status change; merges duplicate variants. */
export function stockDeltas(effect: StockEffect, items: { variantId: number; quantity: number }[]): { variantId: number; delta: number }[] {
  if (effect === "none") return [];
  const sign = effect === "deduct" ? -1 : 1;
  const sums = new Map<number, number>();
  for (const i of items) sums.set(i.variantId, (sums.get(i.variantId) ?? 0) + i.quantity);
  return [...sums].sort((a, b) => a[0] - b[0]).map(([variantId, q]) => ({ variantId, delta: sign * q }));
}

/** Stock is deducted when an order is confirmed and returned when it is cancelled after that point. */
export function stockEffect(from: OrderStatus, to: OrderStatus): StockEffect {
  if (from === "new" && to === "confirmed") return "deduct";
  if (to === "cancelled" && (from === "confirmed" || from === "shipping")) return "restore";
  return "none";
}
