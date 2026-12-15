import type { RowDataPacket } from "mysql2/promise";
import { z } from "zod";
import { getPool } from "./db";
import { ApiError } from "./http";
import { findCartId, isValidToken } from "./cartService";
import { formatOrderCode, isVnPhone, nextOrderSeq, normalizePhone, orderCodePrefix } from "./orderUtils";
import { loadVariants } from "./variantPricing";
import type { OrderLookupResult } from "../lib/types";
import type { OrderSummary } from "../lib/zaloMessage";

const blankToUndef = (v: unknown) => (v === "" || v === null ? undefined : v);

export const checkoutSchema = z.object({
  customerName: z.string().trim().min(1, "Vui lòng nhập họ tên").max(100),
  phone: z.string().trim().max(30).transform(normalizePhone).refine(isVnPhone, "Số điện thoại không hợp lệ"),
  email: z.preprocess(blankToUndef, z.string().trim().email("Email không hợp lệ").max(150).optional()),
  deliveryMethod: z.enum(["delivery", "pickup"]).default("delivery"),
  address: z.string().trim().max(500).default(""),
  note: z.preprocess(blankToUndef, z.string().trim().max(1000).optional()),
  website: z.string().max(200).optional(), // honeypot: humans leave it empty
}).superRefine((d, ctx) => {
  if (d.deliveryMethod === "delivery" && d.address.length < 5) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["address"], message: "Vui lòng nhập địa chỉ giao hàng" });
});
export type CheckoutInput = z.infer<typeof checkoutSchema>;

export const PICKUP_ADDRESS = "Nhận tại shop";

export async function createOrder(cartToken: string | undefined, input: CheckoutInput): Promise<{ code: string; summary: OrderSummary }> {
  if (!isValidToken(cartToken)) throw new ApiError(400, "Giỏ hàng trống");
  const conn = await getPool().getConnection();
  try {
    await conn.beginTransaction();
    const cartId = await findCartId(conn, cartToken, false);
    if (!cartId) throw new ApiError(400, "Giỏ hàng trống");
    const [lines] = await conn.query<RowDataPacket[]>("SELECT id, variant_id, quantity FROM cart_items WHERE cart_id = ? ORDER BY variant_id FOR UPDATE", [cartId]);
    if (!lines.length) throw new ApiError(400, "Giỏ hàng trống");

    // Lock variants, then re-check stock and take prices from the server (never from the client).
    const variants = await loadVariants(conn, lines.map((l) => l.variant_id), { lock: true });
    const problems: string[] = [];
    let subtotal = 0;
    for (const l of lines) {
      const v = variants.get(l.variant_id);
      if (!v || !v.purchasable) problems.push("Có sản phẩm đã ngừng bán");
      else if (v.stock < l.quantity) problems.push(`${v.name} (${v.size}/${v.color}) chỉ còn ${v.stock}`);
      else subtotal += v.price * l.quantity;
    }
    if (problems.length) throw new ApiError(409, `Không thể đặt hàng: ${[...new Set(problems)].join("; ")}. Vui lòng kiểm tra lại giỏ hàng.`);

    const now = new Date();
    const prefix = orderCodePrefix(now);
    const address = input.deliveryMethod === "pickup" ? input.address || PICKUP_ADDRESS : input.address;
    let orderId = 0;
    let code = "";
    for (let attempt = 0; attempt < 5 && !orderId; attempt++) {
      const [last] = await conn.query<RowDataPacket[]>("SELECT code FROM orders WHERE code LIKE ? ORDER BY code DESC LIMIT 1", [`${prefix}%`]);
      code = formatOrderCode(now, nextOrderSeq(last[0]?.code) + attempt);
      try {
        const [res] = await conn.execute<any>(
          `INSERT INTO orders (code, customer_name, phone, email, address, note, delivery_method, status, subtotal, total)
           VALUES (?, ?, ?, ?, ?, ?, ?, 'new', ?, ?)`,
          [code, input.customerName, input.phone, input.email ?? null, address, input.note ?? null, input.deliveryMethod, subtotal, subtotal],
        );
        orderId = res.insertId;
      } catch (e: any) {
        if (e?.code !== "ER_DUP_ENTRY") throw e; // concurrent order took this code: try the next number
      }
    }
    if (!orderId) throw new ApiError(503, "Hệ thống bận, vui lòng thử lại");

    for (const l of lines) {
      const v = variants.get(l.variant_id)!;
      await conn.execute(
        `INSERT INTO order_items (order_id, product_id, variant_id, product_name, size, color, unit_price, quantity) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [orderId, v.productId, v.id, v.name, v.size, v.color, v.price, l.quantity],
      );
    }
    await conn.execute("INSERT INTO order_status_history (order_id, from_status, to_status, note) VALUES (?, NULL, 'new', 'Khách đặt hàng')", [orderId]);
    await conn.execute("DELETE FROM cart_items WHERE cart_id = ?", [cartId]);
    await conn.commit();
    const summary: OrderSummary = {
      code, customerName: input.customerName, phone: input.phone, deliveryMethod: input.deliveryMethod, address, note: input.note ?? null, total: subtotal,
      items: lines.map((l) => { const v = variants.get(l.variant_id)!; return { name: v.name, size: v.size, color: v.color, unitPrice: v.price, quantity: l.quantity }; }),
    };
    return { code, summary };
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally { conn.release(); }
}

export const lookupSchema = z.object({
  code: z.string().trim().toUpperCase().regex(/^SS-\d{8}-\d{4,}$/, "Mã đơn không hợp lệ"),
  phone: z.string().trim().max(30).transform(normalizePhone).refine(isVnPhone, "Số điện thoại không hợp lệ"),
});

/** Returns null for unknown code AND wrong phone alike, so callers cannot probe other customers' orders. */
export async function lookupOrder(input: z.infer<typeof lookupSchema>): Promise<OrderLookupResult | null> {
  const db = getPool();
  const [rows] = await db.query<RowDataPacket[]>("SELECT * FROM orders WHERE code = ? AND phone = ?", [input.code, input.phone]);
  const o = rows[0];
  if (!o) return null;
  const [items] = await db.query<RowDataPacket[]>("SELECT product_name, size, color, unit_price, quantity FROM order_items WHERE order_id = ? ORDER BY id", [o.id]);
  return {
    code: o.code,
    customerName: o.customer_name,
    status: o.status,
    deliveryMethod: o.delivery_method,
    total: Number(o.total),
    createdAt: new Date(o.created_at).toISOString(),
    items: items.map((i) => ({ name: i.product_name, size: i.size, color: i.color, unitPrice: Number(i.unit_price), quantity: i.quantity })),
  };
}
