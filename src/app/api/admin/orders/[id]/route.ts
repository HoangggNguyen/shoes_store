import type { NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { adminNoteSchema, getOrder, setAdminNote } from "@/server/adminOrderService";
import { handleError, json, notFound } from "@/server/http";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };
const parseId = async (ctx: Ctx) => Number((await ctx.params).id);

export async function GET(req: NextRequest, ctx: Ctx) {
  try {
    await requireAdmin(req);
    const id = await parseId(ctx);
    if (!Number.isSafeInteger(id) || id < 1) return notFound("Không tìm thấy đơn hàng");
    const data = await getOrder(id, true);
    return data ? json(data) : notFound("Không tìm thấy đơn hàng");
  } catch (e) { return handleError(e); }
}

// Internal note only; status changes go through /status.
export async function PATCH(req: NextRequest, ctx: Ctx) {
  try {
    await requireAdmin(req);
    const id = await parseId(ctx);
    if (!Number.isSafeInteger(id) || id < 1) return notFound("Không tìm thấy đơn hàng");
    await setAdminNote(id, adminNoteSchema.parse(await req.json().catch(() => ({}))).adminNote);
    return json({ message: "Đã lưu ghi chú" });
  } catch (e) { return handleError(e); }
}
