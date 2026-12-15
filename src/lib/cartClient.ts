import type { CartView } from "./types";

const EVENT = "cart:changed";

async function call(method: string, body?: unknown): Promise<CartView> {
  const res = await fetch("/api/cart", { method, headers: { "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
  const data = (await res.json().catch(() => ({}))) as CartView & { message?: string };
  if (!res.ok) throw new Error(data.message ?? "Không thể cập nhật giỏ hàng");
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent<number>(EVENT, { detail: data.count }));
  return data;
}

export const cartApi = {
  get: () => call("GET"),
  add: (variantId: number, quantity: number) => call("POST", { variantId, quantity }),
  update: (itemId: number, quantity: number) => call("PATCH", { itemId, quantity }),
  remove: (itemId: number) => call("DELETE", { itemId }),
  onChange(cb: (count: number) => void) {
    const h = (e: Event) => cb((e as CustomEvent<number>).detail);
    window.addEventListener(EVENT, h);
    return () => window.removeEventListener(EVENT, h);
  },
};

/** Text used to prefill the contact form from the cart. */
export function cartToMessage(cart: CartView): string {
  const lines = cart.items.map((i) => `- ${i.name} (${i.color}, size ${i.size}) x${i.quantity}`);
  return `Tôi quan tâm các sản phẩm trong giỏ:\n${lines.join("\n")}\nTạm tính: ${new Intl.NumberFormat("vi-VN").format(cart.subtotal)} ₫`;
}
