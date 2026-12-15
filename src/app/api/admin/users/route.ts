import type { NextRequest } from "next/server";
import type { RowDataPacket } from "mysql2/promise";
import bcryptjs from "bcryptjs";
import { z } from "zod";
import { requireAdmin } from "@/server/adminAuth";
import { getPool } from "@/server/db";
import { handleError, json } from "@/server/http";
import { MIN_PASSWORD_LENGTH } from "@/server/adminUsers";

export const dynamic = "force-dynamic";

const createSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(255),
  name: z.string().trim().min(1).max(100),
  password: z.string().min(MIN_PASSWORD_LENGTH, `Mật khẩu tối thiểu ${MIN_PASSWORD_LENGTH} ký tự`).max(200),
});

// password_hash is never selected.
export async function GET(req: NextRequest) {
  try {
    await requireAdmin(req);
    const [items] = await getPool().query<RowDataPacket[]>("SELECT id, email, name, role, is_active, last_login_at, created_at FROM admin_users ORDER BY id");
    return json({ items });
  } catch (e) { return handleError(e); }
}

export async function POST(req: NextRequest) {
  try {
    await requireAdmin(req);
    const d = createSchema.parse(await req.json().catch(() => ({})));
    const hash = await bcryptjs.hash(d.password, 10);
    const [res] = await getPool().execute<any>("INSERT INTO admin_users (email, password_hash, name, role, is_active) VALUES (?, ?, ?, 'admin', 1)", [d.email, hash, d.name]);
    return json({ id: res.insertId, email: d.email, name: d.name }, 201);
  } catch (e) { return handleError(e); } // duplicate email -> 409 via handleError
}
