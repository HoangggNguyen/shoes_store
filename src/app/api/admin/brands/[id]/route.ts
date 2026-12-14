import { type NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { json, handleError, notFound } from "@/server/http";
import { adminBrandSchema } from "@/server/query";
import { adminBrandRepository } from "@/server/repositories";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin(request);
    const { id } = await context.params;
    const brandId = parseInt(id, 10);

    const brand = await adminBrandRepository.findById(brandId);
    if (!brand) {
      return notFound("Thương hiệu không tìm thấy");
    }

    return json(brand);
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
    const brandId = parseInt(id, 10);

    const existing = await adminBrandRepository.findById(brandId);
    if (!existing) {
      return notFound("Thương hiệu không tìm thấy");
    }

    const body = await request.json();
    const data = adminBrandSchema.parse(body);

    // Check slug uniqueness if changed
    if (data.slug && data.slug !== existing.slug) {
      if (await adminBrandRepository.checkSlugExists(data.slug, brandId)) {
        return json({ message: "Slug đã tồn tại", fields: { slug: "Slug này đã được sử dụng" } }, 409);
      }
    }

    await adminBrandRepository.update(brandId, data);
    const updated = await adminBrandRepository.findById(brandId);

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
    const brandId = parseInt(id, 10);

    const existing = await adminBrandRepository.findById(brandId);
    if (!existing) {
      return notFound("Thương hiệu không tìm thấy");
    }

    // Check if brand has products
    if (await adminBrandRepository.hasProducts(brandId)) {
      return json(
        { message: "Không thể xóa thương hiệu này vì nó có sản phẩm" },
        409
      );
    }
    if (await adminBrandRepository.hasCampaigns(brandId)) return json({ message: "Thương hiệu đang được dùng trong chiến dịch" }, 409);

    await adminBrandRepository.delete(brandId);
    return json({ message: "Thương hiệu đã bị xóa" });
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}
