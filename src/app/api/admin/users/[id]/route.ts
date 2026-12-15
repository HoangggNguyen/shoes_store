import type { NextRequest } from "next/server";
import type { RowDataPacket } from "mysql2/promise";
import bcryptjs from "bcryptjs";
import { z } from "zod";
import { requireAdmin } from "@/server/adminAuth";
import { getPool } from "@/server/db";
import { ApiError, handleError, json, notFound } from "@/server/http";
import { checkDeactivate, MIN_PASSWORD_LENGTH } from "@/server/adminUsers";

export const dynamic = "force-dynamic";

const patchSchema = z.object({
  is_active: z.boolean().optional(),
  password: z.string().min(MIN_PASSWORD_LENGTH, `Mật khẩu tối thiểu ${MIN_PASSWORD_LENGTH} ký tự`).max(200).optional(),
}).refine((d) => d.is_active !== undefined || d.password !== undefined, { message: "Không có thay đổi" });

export async function PATCH(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const conn = await getPool().getConnection();
  try {
    const session = await requireAdmin(req);
    const id = Number((await ctx.params).id);
    if (!Number.isSafeInteger(id) || id < 1) return notFound();
    const d = patchSchema.parse(await req.json().catch(() => ({})));

    await conn.beginTransaction();
    // Lock every admin row so two concurrent "lock account" requests cannot remove the last active admin.
    const [admins] = await conn.query<RowDataPacket[]>("SELECT id, is_active FROM admin_users FOR UPDATE");
    const target = admins.find((a) => a.id === id);
    if (!target) { await conn.rollback(); return notFound(); }

    if (d.is_active === false) {
      const msg = checkDeactivate({ actingId: session.admin_user_id, targetId: id, targetIsActive: !!target.is_active, activeCount: admins.filter((a) => a.is_active).length });
      if (msg) throw new ApiError(400, msg);
    }
    if (d.is_active !== undefined) await conn.execute("UPDATE admin_users SET is_active = ? WHERE id = ?", [d.is_active ? 1 : 0, id]);
    if (d.password !== undefined) await conn.execute("UPDATE admin_users SET password_hash = ? WHERE id = ?", [await bcryptjs.hash(d.password, 10), id]);
    // A locked account or a changed password must lose its existing sessions.
    if (d.is_active === false || d.password !== undefined) await conn.execute("DELETE FROM admin_sessions WHERE admin_user_id = ?", [id]);
    await conn.commit();
    return json({ id, ...(d.is_active !== undefined && { is_active: d.is_active }) });
  } catch (e) {
    await conn.rollback().catch(() => {});
    return handleError(e);
  } finally { conn.release(); }
}
