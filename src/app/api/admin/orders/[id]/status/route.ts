import type { NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { changeStatus, statusChangeSchema } from "@/server/adminOrderService";
import { handleError, json, notFound } from "@/server/http";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  try {
    const session = await requireAdmin(req);
    const id = Number((await ctx.params).id);
    if (!Number.isSafeInteger(id) || id < 1) return notFound("Không tìm thấy đơn hàng");
    const body = statusChangeSchema.parse(await req.json().catch(() => ({})));
    return json(await changeStatus(id, body.status, session.admin_user_id, body.note));
  } catch (e) { return handleError(e); }
}
