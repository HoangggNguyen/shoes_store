import { type NextRequest } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/server/adminAuth";
import { json, handleError, notFound } from "@/server/http";
import { adminImageRepository, adminProductRepository } from "@/server/repositories";

export const dynamic = "force-dynamic";

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin(request);
    const { id } = await context.params;
    const productId = parseInt(id, 10);

    const product = await adminProductRepository.findById(productId);
    if (!product) {
      return notFound("Sản phẩm không tìm thấy");
    }

    const body = await request.json();
    const schema = z.object({
      ids: z.array(z.coerce.number().int().positive()),
    });
    const { ids } = schema.parse(body);

    // Verify all images belong to this product
    for (const imageId of ids) {
      const image = await adminImageRepository.findById(imageId);
      if (!image || image.product_id !== productId) {
        return notFound(`Ảnh ${imageId} không tồn tại hoặc không thuộc sản phẩm này`);
      }
    }

    await adminImageRepository.reorder(productId, ids);
    return json({ message: "Thứ tự ảnh đã được cập nhật" });
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}
