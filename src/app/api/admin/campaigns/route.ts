import { type NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { campaignRepository } from "@/server/campaigns";
import { handleError, json } from "@/server/http";
import { campaignSchema } from "@/server/query";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try { await requireAdmin(request); return json({ campaigns: await campaignRepository.list() }); }
  catch (error) { return handleError(error); }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdmin(request);
    const data = campaignSchema.parse(await request.json());
    const id = await campaignRepository.save(data);
    return json({ id }, 201);
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_CAMPAIGN_TARGET") return json({ message: "Đối tượng áp dụng không tồn tại" }, 400);
    return handleError(error);
  }
}
