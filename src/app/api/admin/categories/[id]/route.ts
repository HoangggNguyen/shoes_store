import { type NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { json, handleError, notFound } from "@/server/http";
import { adminCategorySchema } from "@/server/query";
import { adminCategoryRepository } from "@/server/repositories";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin(request);
    const { id } = await context.params;
    const categoryId = parseInt(id, 10);

    const category = await adminCategoryRepository.findById(categoryId);
    if (!category) {
      return notFound("Loại giày không tìm thấy");
    }

    return json(category);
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
    const categoryId = parseInt(id, 10);

    const existing = await adminCategoryRepository.findById(categoryId);
    if (!existing) {
      return notFound("Loại giày không tìm thấy");
    }

    const body = await request.json();
    const data = adminCategorySchema.parse(body);

    // Check slug uniqueness if changed
    if (data.slug && data.slug !== existing.slug) {
      if (await adminCategoryRepository.checkSlugExists(data.slug, categoryId)) {
        return json({ message: "Slug đã tồn tại", fields: { slug: "Slug này đã được sử dụng" } }, 409);
      }
    }

    await adminCategoryRepository.update(categoryId, data);
    const updated = await adminCategoryRepository.findById(categoryId);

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
    const categoryId = parseInt(id, 10);

    const existing = await adminCategoryRepository.findById(categoryId);
    if (!existing) {
      return notFound("Loại giày không tìm thấy");
    }

    // Check if category has products
    if (await adminCategoryRepository.hasProducts(categoryId)) {
      return json(
        { message: "Không thể xóa loại giày này vì nó có sản phẩm" },
        409
      );
    }
    if (await adminCategoryRepository.hasCampaigns(categoryId)) return json({ message: "Loại giày đang được dùng trong chiến dịch" }, 409);

    await adminCategoryRepository.delete(categoryId);
    return json({ message: "Loại giày đã bị xóa" });
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}
