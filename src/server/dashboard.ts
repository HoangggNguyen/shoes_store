import type { RowDataPacket } from "mysql2/promise";
import { getPool } from "./db";

export const LOW_STOCK_THRESHOLD = 3;
const VN_OFFSET = "INTERVAL 7 HOUR"; // revenue days follow Vietnam time; created_at is UTC

export async function dashboardData() {
  const db = getPool();
  const q = async (sql: string, args: unknown[] = []) => (await db.query<RowDataPacket[]>(sql, args))[0];
  const [counts] = await q(
    `SELECT SUM(status = 'new') AS new_orders, SUM(status IN ('confirmed','shipping')) AS processing FROM orders`,
  );
  const [unread] = await q("SELECT COUNT(*) AS n FROM contact_messages WHERE status = 'new'");
  const revenue = await q(
    `SELECT DATE(DATE_ADD(updated_at, ${VN_OFFSET})) AS day, COUNT(*) AS orders, SUM(total) AS revenue
     FROM orders WHERE status = 'completed' AND updated_at >= DATE_SUB(UTC_TIMESTAMP(), INTERVAL 14 DAY)
     GROUP BY day ORDER BY day DESC`,
  );
  const lowStock = await q(
    `SELECT p.id, p.name, s.label AS size, v.color, v.stock FROM product_variants v
     JOIN products p ON p.id = v.product_id JOIN sizes s ON s.id = v.size_id
     WHERE p.is_active = 1 AND p.deleted_at IS NULL AND v.stock <= ? ORDER BY v.stock, p.name LIMIT 15`,
    [LOW_STOCK_THRESHOLD],
  );
  const latest = await q("SELECT id, code, customer_name, total, created_at, viewed_at FROM orders WHERE status = 'new' ORDER BY created_at DESC LIMIT 5");
  return {
    newOrders: Number(counts.new_orders ?? 0),
    processing: Number(counts.processing ?? 0),
    unreadContacts: Number(unread.n),
    revenue: revenue.map((r) => ({ day: String(r.day).slice(0, 10), orders: Number(r.orders), revenue: Number(r.revenue) })),
    lowStock: lowStock.map((r) => ({ id: r.id, name: r.name, size: r.size, color: r.color, stock: Number(r.stock) })),
    latest: latest.map((r) => ({ id: r.id, code: r.code, customer: r.customer_name, total: Number(r.total), createdAt: new Date(r.created_at).toISOString(), viewed: !!r.viewed_at })),
  };
}
