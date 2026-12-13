import { type NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { json, handleError, notFound } from "@/server/http";
import { adminVariantSchema } from "@/server/query";
import { adminVariantRepository } from "@/server/repositories";

export const dynamic = "force-dynamic";

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ variantId: string }> }
) {
  try {
    await requireAdmin(request);
    const { variantId } = await context.params;
    const id = parseInt(variantId, 10);

    const variant = await adminVariantRepository.findById(id);
    if (!variant) {
      return notFound("Biến thể không tìm thấy");
    }

    const body = await request.json();
    const data = adminVariantSchema.parse(body);

    // Check for duplicate if size or color changed
    if ((data.size_id || data.color) && data.size_id && data.color) {
      const checkSize = data.size_id !== undefined ? data.size_id : variant.size_id;
      const checkColor = data.color !== undefined ? data.color : variant.color;
      
      if (await adminVariantRepository.checkDuplicate(variant.product_id, checkSize, checkColor, id)) {
        return json(
          { message: "Biến thể này đã tồn tại", fields: { color: "Size và màu này đã có" } },
          409
        );
      }
    }

    await adminVariantRepository.update(id, data);

    const updated = await adminVariantRepository.findById(id);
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
  context: { params: Promise<{ variantId: string }> }
) {
  try {
    await requireAdmin(request);
    const { variantId } = await context.params;
    const id = parseInt(variantId, 10);

    const variant = await adminVariantRepository.findById(id);
    if (!variant) {
      return notFound("Biến thể không tìm thấy");
    }

    await adminVariantRepository.delete(id);
    return json({ message: "Biến thể đã bị xóa" });
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}
