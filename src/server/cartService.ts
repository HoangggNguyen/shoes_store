import { randomUUID } from "crypto";
import type { RowDataPacket } from "mysql2/promise";
import { z } from "zod";
import { getPool } from "./db";
import { ApiError } from "./http";
import { loadVariants, type Queryable } from "./variantPricing";
import type { CartItem, CartView } from "../lib/types";

export const CART_COOKIE = "cart_token";
export const CART_MAX_AGE = 30 * 24 * 3600;
export const MAX_LINE_QTY = 20;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const addItemSchema = z.object({ variantId: z.coerce.number().int().positive(), quantity: z.coerce.number().int().min(1).max(MAX_LINE_QTY).default(1) });
export const updateItemSchema = z.object({ itemId: z.coerce.number().int().positive(), quantity: z.coerce.number().int().min(1).max(MAX_LINE_QTY) });
export const removeItemSchema = z.object({ itemId: z.coerce.number().int().positive() });

export const isValidToken = (t: string | undefined | null): t is string => !!t && UUID.test(t);
export const newToken = () => randomUUID();

async function cartId(db: Queryable, token: string | undefined, create: boolean): Promise<number | null> {
  if (isValidToken(token)) {
    const [rows] = await db.query<RowDataPacket[]>("SELECT id FROM carts WHERE token = ?", [token]);
    if (rows[0]) return rows[0].id;
  }
  if (!create) return null;
  const [res] = await db.execute<any>("INSERT INTO carts (token) VALUES (?)", [isValidToken(token) ? token : newToken()]);
  return res.insertId;
}

export async function tokenForCartId(id: number): Promise<string> {
  const [rows] = await getPool().query<RowDataPacket[]>("SELECT token FROM carts WHERE id = ?", [id]);
  return rows[0].token;
}

export const emptyCart = (): CartView => ({ items: [], subtotal: 0, count: 0, canCheckout: false });

export async function readCart(token: string | undefined): Promise<CartView> {
  const db = getPool();
  const id = await cartId(db, token, false);
  return id ? viewOf(db, id) : emptyCart();
}

export async function viewOf(db: Queryable, id: number): Promise<CartView> {
  const [lines] = await db.query<RowDataPacket[]>("SELECT id, variant_id, quantity, unit_price_snapshot FROM cart_items WHERE cart_id = ? ORDER BY id", [id]);
  const variants = await loadVariants(db, lines.map((l) => l.variant_id));
  const items: CartItem[] = lines.map((l) => {
    const v = variants.get(l.variant_id)!;
    const problem = !v.purchasable ? "unavailable" : v.stock <= 0 ? "out_of_stock" : v.stock < l.quantity ? "insufficient_stock" : null;
    return {
      id: l.id, variantId: v.id, slug: v.slug, name: v.name, imageUrl: v.imageUrl, color: v.color, size: v.size,
      quantity: l.quantity, unitPrice: v.price, addedPrice: Number(l.unit_price_snapshot), stock: v.stock,
      priceChanged: Number(l.unit_price_snapshot) !== v.price, problem,
    };
  });
  const subtotal = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  return { items, subtotal, count: items.reduce((s, i) => s + i.quantity, 0), canCheckout: items.length > 0 && items.every((i) => !i.problem) };
}

export async function addItem(token: string | undefined, input: z.infer<typeof addItemSchema>): Promise<{ cartId: number; view: CartView }> {
  const conn = await getPool().getConnection();
  try {
    await conn.beginTransaction();
    const variants = await loadVariants(conn, [input.variantId], { lock: true });
    const v = variants.get(input.variantId);
    if (!v || !v.purchasable) throw new ApiError(404, "Sản phẩm không tồn tại hoặc đã ngừng bán");
    const id = (await cartId(conn, token, true))!;
    const [existing] = await conn.query<RowDataPacket[]>("SELECT id, quantity FROM cart_items WHERE cart_id = ? AND variant_id = ? FOR UPDATE", [id, v.id]);
    const total = (existing[0]?.quantity ?? 0) + input.quantity;
    if (v.stock <= 0) throw new ApiError(409, "Sản phẩm đã hết hàng");
    if (total > v.stock) throw new ApiError(409, `Chỉ còn ${v.stock} sản phẩm trong kho`);
    if (total > MAX_LINE_QTY) throw new ApiError(400, `Tối đa ${MAX_LINE_QTY} sản phẩm mỗi dòng`);
    if (existing[0]) await conn.execute("UPDATE cart_items SET quantity = ?, unit_price_snapshot = ? WHERE id = ?", [total, v.price, existing[0].id]);
    else await conn.execute("INSERT INTO cart_items (cart_id, variant_id, quantity, unit_price_snapshot) VALUES (?, ?, ?, ?)", [id, v.id, total, v.price]);
    await conn.execute("UPDATE carts SET updated_at = NOW() WHERE id = ?", [id]);
    await conn.commit();
    return { cartId: id, view: await viewOf(getPool(), id) };
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally { conn.release(); }
}

export async function updateItem(token: string | undefined, input: z.infer<typeof updateItemSchema>): Promise<CartView> {
  const db = getPool();
  const id = await cartId(db, token, false);
  if (!id) throw new ApiError(404, "Giỏ hàng trống");
  const [rows] = await db.query<RowDataPacket[]>("SELECT variant_id FROM cart_items WHERE id = ? AND cart_id = ?", [input.itemId, id]);
  if (!rows[0]) throw new ApiError(404, "Không tìm thấy dòng trong giỏ");
  const v = (await loadVariants(db, [rows[0].variant_id])).get(rows[0].variant_id)!;
  if (!v.purchasable || v.stock <= 0) throw new ApiError(409, "Sản phẩm đã hết hàng");
  if (input.quantity > v.stock) throw new ApiError(409, `Chỉ còn ${v.stock} sản phẩm trong kho`);
  await db.execute("UPDATE cart_items SET quantity = ?, unit_price_snapshot = ? WHERE id = ?", [input.quantity, v.price, input.itemId]);
  return viewOf(db, id);
}

export async function removeItem(token: string | undefined, itemId: number): Promise<CartView> {
  const db = getPool();
  const id = await cartId(db, token, false);
  if (!id) return emptyCart();
  await db.execute("DELETE FROM cart_items WHERE id = ? AND cart_id = ?", [itemId, id]);
  return viewOf(db, id);
}

export { cartId as findCartId };
