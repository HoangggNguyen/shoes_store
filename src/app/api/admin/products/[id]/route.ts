import { type NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { json, handleError, notFound } from "@/server/http";
import { adminProductSchema } from "@/server/query";
import { adminProductRepository } from "@/server/repositories";
import { generateSlug } from "@/server/slug";
import { assertCanPublish } from "@/server/imageService";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin(request);
    const { id } = await context.params;
    const productId = parseInt(id, 10);

    const details = await adminProductRepository.findByIdWithDetails(productId);
    if (!details || details.product.deleted_at) {
      return notFound("Sản phẩm không tìm thấy");
    }

    return json(details);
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
    const productId = parseInt(id, 10);

    const body = await request.json();
    const data = adminProductSchema.parse(body);
    data.slug = data.slug || generateSlug(data.name);
    if (!data.slug) return json({ message: "Vui lòng nhập đường dẫn sản phẩm hợp lệ" }, 400);

    // Check if product exists
    const existing = await adminProductRepository.findById(productId);
    if (!existing || existing.deleted_at) {
      return notFound("Sản phẩm không tìm thấy");
    }

    // Check slug uniqueness if slug is being changed
    if (data.slug && data.slug !== existing.slug) {
      if (await adminProductRepository.checkSlugExists(data.slug, productId)) {
        return json({ message: "Slug đã tồn tại", fields: { slug: "Slug này đã được sử dụng" } }, 409);
      }
    }

    if (!data.categories.includes(data.category_id)) data.categories.push(data.category_id);
    if (data.is_active) await assertCanPublish(productId);
    await adminProductRepository.updateWithCategories(productId, data);

    const updated = await adminProductRepository.findById(productId);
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
    const productId = parseInt(id, 10);

    const existing = await adminProductRepository.findById(productId);
    if (!existing || existing.deleted_at) {
      return notFound("Sản phẩm không tìm thấy");
    }

    // Soft delete
    await adminProductRepository.softDelete(productId);

    return json({ message: "Sản phẩm đã bị xóa" });
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}
