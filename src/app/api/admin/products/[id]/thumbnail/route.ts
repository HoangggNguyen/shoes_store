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
      imageId: z.coerce.number().int().positive().optional(),
    });
    const { imageId } = schema.parse(body);

    if (imageId) {
      const image = await adminImageRepository.findById(imageId);
      if (!image || image.product_id !== productId) {
        return notFound("Ảnh không tồn tại hoặc không thuộc sản phẩm này");
      }
    }

    await adminImageRepository.updateThumbnail(productId, imageId || null);
    return json({ message: "Ảnh đại diện đã được cập nhật" });
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}
