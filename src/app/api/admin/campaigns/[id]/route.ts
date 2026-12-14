import { type NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { campaignRepository } from "@/server/campaigns";
import { handleError, json, notFound } from "@/server/http";
import { campaignSchema } from "@/server/query";
import { z } from "zod";

export const dynamic = "force-dynamic";
type Context = { params: Promise<{ id: string }> };
const idOf = async (context: Context) => z.coerce.number().int().positive().parse((await context.params).id);

export async function GET(request: NextRequest, context: Context) {
  try {
    await requireAdmin(request);
    const campaign = await campaignRepository.find(await idOf(context));
    return campaign ? json(campaign) : notFound("Chiến dịch không tồn tại");
  } catch (error) { return handleError(error); }
}
export async function PUT(request: NextRequest, context: Context) {
  try {
    await requireAdmin(request);
    const data = campaignSchema.parse(await request.json());
    await campaignRepository.save(data, await idOf(context));
    return json({ message: "Đã lưu chiến dịch" });
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_CAMPAIGN_TARGET") return json({ message: "Đối tượng áp dụng không tồn tại" }, 400);
    if (error instanceof Error && error.message === "CAMPAIGN_NOT_FOUND") return notFound("Chiến dịch không tồn tại");
    return handleError(error);
  }
}
export async function DELETE(request: NextRequest, context: Context) {
  try {
    await requireAdmin(request);
    return await campaignRepository.remove(await idOf(context)) ? json({ message: "Đã xóa chiến dịch" }) : notFound("Chiến dịch không tồn tại");
  } catch (error) { return handleError(error); }
}
