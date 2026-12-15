import type { NextRequest } from "next/server";
import type { RowDataPacket } from "mysql2/promise";
import { z } from "zod";
import { requireAdmin } from "@/server/adminAuth";
import { getPool } from "@/server/db";
import { handleError, json } from "@/server/http";

export const dynamic = "force-dynamic";

const blank = (v: unknown) => (v === "" || v === null ? undefined : v);
const listSchema = z.object({
  status: z.preprocess(blank, z.enum(["new", "read", "handled"]).optional()),
  page: z.preprocess(blank, z.coerce.number().int().min(1).default(1)),
  limit: z.preprocess(blank, z.coerce.number().int().min(1).max(100).default(20)),
});

export async function GET(req: NextRequest) {
  try {
    await requireAdmin(req);
    const sp = req.nextUrl.searchParams;
    const f = listSchema.parse({ status: sp.get("status"), page: sp.get("page"), limit: sp.get("limit") });
    const where = f.status ? "WHERE c.status = ?" : "";
    const args = f.status ? [f.status] : [];
    const db = getPool();
    const [items] = await db.query<RowDataPacket[]>(
      `SELECT c.id, c.name, c.phone, c.email, c.message, c.status, c.created_at, c.read_at, p.name AS product_name, p.slug AS product_slug
       FROM contact_messages c LEFT JOIN products p ON p.id = c.product_id ${where}
       ORDER BY c.created_at DESC, c.id DESC LIMIT ? OFFSET ?`,
      [...args, f.limit, (f.page - 1) * f.limit],
    );
    const [[count]] = (await db.query<RowDataPacket[]>(`SELECT COUNT(*) AS total FROM contact_messages c ${where}`, args)) as unknown as [{ total: number }[]];
    const [[unread]] = (await db.query<RowDataPacket[]>("SELECT COUNT(*) AS n FROM contact_messages WHERE status = 'new'")) as unknown as [{ n: number }[]];
    return json({ items, total: Number(count.total), unread: Number(unread.n), page: f.page, limit: f.limit });
  } catch (e) { return handleError(e); }
}
