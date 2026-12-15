export interface OrderSummary {
  code: string;
  customerName: string;
  phone: string;
  deliveryMethod: "delivery" | "pickup";
  address: string;
  note?: string | null;
  total: number;
  items: { name: string; size: string; color: string; unitPrice: number; quantity: number }[];
}

const vnd = (n: number) => new Intl.NumberFormat("vi-VN").format(n) + " ₫";

export function buildZaloMessage(o: OrderSummary): string {
  const lines = o.items.map((i) => `- ${i.name} | ${i.color} | size ${i.size} | ${vnd(i.unitPrice)} x ${i.quantity}`);
  return [
    `Đơn hàng ${o.code}`,
    ...lines,
    `Tổng: ${vnd(o.total)}`,
    `Khách: ${o.customerName} - ${o.phone}`,
    `Nhận hàng: ${o.deliveryMethod === "pickup" ? "Nhận tại shop" : `Giao tận nơi (COD) - ${o.address}`}`,
    ...(o.note ? [`Ghi chú: ${o.note}`] : []),
  ].join("\n");
}

/** Zalo cannot prefill text from a link, so the UI copies the message and opens this chat. */
export function zaloLink(phone: string): string | null {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 9 ? `https://zalo.me/${digits}` : null;
}
