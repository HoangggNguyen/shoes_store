import type { RowDataPacket } from "mysql2/promise";
import { z } from "zod";
import { getPool } from "./db";
import { ApiError } from "./http";
import { canTransition, ORDER_STATUSES, STATUS_LABELS, stockDeltas, stockEffect, type OrderStatus } from "./orderState";

const blank = (v: unknown) => (v === "" || v === null ? undefined : v);

export const orderListSchema = z.object({
  status: z.preprocess(blank, z.enum(ORDER_STATUSES).optional()),
  from: z.preprocess(blank, z.string().date().optional()),
  to: z.preprocess(blank, z.string().date().optional()),
  q: z.preprocess(blank, z.string().trim().max(100).optional()),
  page: z.preprocess(blank, z.coerce.number().int().min(1).default(1)),
  limit: z.preprocess(blank, z.coerce.number().int().min(1).max(100).default(20)),
});

export const statusChangeSchema = z.object({
  status: z.enum(ORDER_STATUSES),
  note: z.preprocess(blank, z.string().trim().max(500).optional()),
});
export const adminNoteSchema = z.object({ adminNote: z.string().trim().max(2000) });

export async function listOrders(f: z.infer<typeof orderListSchema>) {
  const where: string[] = ["1=1"];
  const args: unknown[] = [];
  if (f.status) { where.push("o.status = ?"); args.push(f.status); }
  // Dates are Vietnam calendar days; created_at is stored in UTC.
  if (f.from) { where.push("o.created_at >= DATE_SUB(?, INTERVAL 7 HOUR)"); args.push(f.from); }
  if (f.to) { where.push("o.created_at < DATE_SUB(DATE_ADD(?, INTERVAL 1 DAY), INTERVAL 7 HOUR)"); args.push(f.to); }
  if (f.q) {
    where.push("(o.code LIKE ? OR o.phone LIKE ? OR o.customer_name LIKE ?)");
    const like = `%${f.q.replace(/[%_\\]/g, "\\$&")}%`;
    args.push(like, like, like);
  }
  const w = where.join(" AND ");
  const db = getPool();
  const [rows] = await db.query<RowDataPacket[]>(
    `SELECT o.id, o.code, o.customer_name, o.phone, o.delivery_method, o.status, o.total, o.created_at, o.viewed_at,
            (SELECT COALESCE(SUM(quantity), 0) FROM order_items WHERE order_id = o.id) AS item_count
     FROM orders o WHERE ${w} ORDER BY o.created_at DESC, o.id DESC LIMIT ? OFFSET ?`,
    [...args, f.limit, (f.page - 1) * f.limit],
  );
  const [[{ total }]] = (await db.query<RowDataPacket[]>(`SELECT COUNT(*) AS total FROM orders o WHERE ${w}`, args)) as unknown as [{ total: number }[]];
  return { items: rows, total: Number(total), page: f.page, limit: f.limit };
}

/** Returns the order with items and history. Opening it marks it as viewed. */
export async function getOrder(id: number, markViewed: boolean) {
  const db = getPool();
  const [rows] = await db.query<RowDataPacket[]>("SELECT * FROM orders WHERE id = ?", [id]);
  if (!rows[0]) return null;
  if (markViewed && !rows[0].viewed_at) {
    await db.execute("UPDATE orders SET viewed_at = NOW() WHERE id = ? AND viewed_at IS NULL", [id]);
    rows[0].viewed_at = new Date();
  }
  const [items] = await db.query<RowDataPacket[]>("SELECT id, variant_id, product_id, product_name, size, color, unit_price, quantity FROM order_items WHERE order_id = ? ORDER BY id", [id]);
  const [history] = await db.query<RowDataPacket[]>(
    `SELECT h.id, h.from_status, h.to_status, h.note, h.created_at, u.email AS admin_email
     FROM order_status_history h LEFT JOIN admin_users u ON u.id = h.admin_user_id WHERE h.order_id = ? ORDER BY h.id`,
    [id],
  );
  return { order: rows[0], items, history };
}

export async function changeStatus(id: number, to: OrderStatus, adminUserId: number, note?: string) {
  const conn = await getPool().getConnection();
  try {
    await conn.beginTransaction();
    const [rows] = await conn.query<RowDataPacket[]>("SELECT id, status FROM orders WHERE id = ? FOR UPDATE", [id]);
    if (!rows[0]) throw new ApiError(404, "Không tìm thấy đơn hàng");
    const from = rows[0].status as OrderStatus;
    if (!canTransition(from, to)) throw new ApiError(400, `Không thể chuyển từ "${STATUS_LABELS[from]}" sang "${STATUS_LABELS[to]}"`);

    const effect = stockEffect(from, to);
    if (effect !== "none") {
      const [items] = await conn.query<RowDataPacket[]>("SELECT variant_id, quantity FROM order_items WHERE order_id = ?", [id]);
      for (const d of stockDeltas(effect, items.map((i) => ({ variantId: i.variant_id, quantity: i.quantity })))) {
        // Variants are locked in ascending id order so two concurrent orders cannot deadlock.
        const [v] = await conn.query<RowDataPacket[]>(
          `SELECT v.stock, p.name, s.label FROM product_variants v JOIN products p ON p.id = v.product_id JOIN sizes s ON s.id = v.size_id WHERE v.id = ? FOR UPDATE`,
          [d.variantId],
        );
        if (!v[0]) {
          if (effect === "deduct") throw new ApiError(409, "Có sản phẩm trong đơn không còn tồn tại");
          continue; // restoring stock of a deleted variant is a no-op
        }
        if (effect === "deduct" && v[0].stock + d.delta < 0)
          throw new ApiError(409, `Không đủ tồn kho: ${v[0].name} (size ${v[0].label}) còn ${v[0].stock}, cần ${-d.delta}`);
        await conn.execute("UPDATE product_variants SET stock = stock + ? WHERE id = ?", [d.delta, d.variantId]);
      }
    }
    await conn.execute("UPDATE orders SET status = ?, viewed_at = COALESCE(viewed_at, NOW()) WHERE id = ?", [to, id]);
    await conn.execute("INSERT INTO order_status_history (order_id, from_status, to_status, admin_user_id, note) VALUES (?, ?, ?, ?, ?)", [id, from, to, adminUserId, note ?? null]);
    await conn.commit();
    return { from, to };
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally { conn.release(); }
}

export async function setAdminNote(id: number, adminNote: string) {
  const [res] = await getPool().execute<any>("UPDATE orders SET admin_note = ? WHERE id = ?", [adminNote || null, id]);
  if (!res.affectedRows) throw new ApiError(404, "Không tìm thấy đơn hàng");
}

export async function orderCounters() {
  const [rows] = await getPool().query<RowDataPacket[]>(
    `SELECT SUM(status = 'new') AS new_orders, SUM(status = 'new' AND viewed_at IS NULL) AS unviewed FROM orders`,
  );
  return { newOrders: Number(rows[0].new_orders ?? 0), unviewed: Number(rows[0].unviewed ?? 0) };
}
