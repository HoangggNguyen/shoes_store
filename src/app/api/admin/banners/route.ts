import { type NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { json, handleError } from "@/server/http";
import { adminBannerSchema } from "@/server/query";
import { adminBannerRepository } from "@/server/repositories";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await requireAdmin(request);
    const banners = await adminBannerRepository.list();
    return json({ banners });
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdmin(request);
    const body = await request.json();
    const data = adminBannerSchema.parse(body);

    const id = await adminBannerRepository.create(data);
    const banner = await adminBannerRepository.findById(id);

    return json(banner, 201);
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}
