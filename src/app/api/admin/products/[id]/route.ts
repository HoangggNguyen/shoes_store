import { type NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { json, handleError, notFound } from "@/server/http";
import { adminProductSchema } from "@/server/query";
import { adminProductRepository } from "@/server/repositories";
import { generateSlug, ensureUniqueSlug } from "@/server/slug";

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
    if (!details) {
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

    // Check if product exists
    const existing = await adminProductRepository.findById(productId);
    if (!existing) {
      return notFound("Sản phẩm không tìm thấy");
    }

    // Check slug uniqueness if slug is being changed
    if (data.slug && data.slug !== existing.slug) {
      if (await adminProductRepository.checkSlugExists(data.slug, productId)) {
        return json({ message: "Slug đã tồn tại", fields: { slug: "Slug này đã được sử dụng" } }, 409);
      }
    }

    await adminProductRepository.update(productId, data);

    // Update categories if provided
    if ('categories' in body) {
      await adminProductRepository.updateCategories(productId, data.categories || []);
    }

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
    if (!existing) {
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
