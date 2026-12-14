import { type NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { campaignRepository } from "@/server/campaigns";
import { handleError, json } from "@/server/http";
import { campaignSchema } from "@/server/query";
import { z } from "zod";

export const dynamic = "force-dynamic";
export async function POST(request: NextRequest) {
  try {
    await requireAdmin(request);
    const body = await request.json();
    const { campaign_id } = z.object({ campaign_id: z.number().int().positive().safe().optional() }).parse(body);
    return json({ items: await campaignRepository.preview(campaignSchema.parse(body), campaign_id) });
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_CAMPAIGN_TARGET") return json({ message: "Đối tượng áp dụng không tồn tại" }, 400);
    return handleError(error);
  }
}
