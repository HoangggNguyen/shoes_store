import { type NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { json, handleError, notFound } from "@/server/http";
import { adminBannerSchema } from "@/server/query";
import { adminBannerRepository } from "@/server/repositories";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin(request);
    const { id } = await context.params;
    const bannerId = parseInt(id, 10);

    const banner = await adminBannerRepository.findById(bannerId);
    if (!banner) {
      return notFound("Banner không tìm thấy");
    }

    return json(banner);
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin(request);
    const { id } = await context.params;
    const bannerId = parseInt(id, 10);

    const existing = await adminBannerRepository.findById(bannerId);
    if (!existing) {
      return notFound("Banner không tìm thấy");
    }

    const body = await request.json();
    const data = adminBannerSchema.parse(body);

    await adminBannerRepository.update(bannerId, data);
    const updated = await adminBannerRepository.findById(bannerId);

    return json(updated);
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin(request);
    const { id } = await context.params;
    const bannerId = parseInt(id, 10);

    const existing = await adminBannerRepository.findById(bannerId);
    if (!existing) {
      return notFound("Banner không tìm thấy");
    }

    await adminBannerRepository.delete(bannerId);
    return json({ message: "Banner đã bị xóa" });
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}
