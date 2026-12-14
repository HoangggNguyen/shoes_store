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

    const existing = await adminImageRepository.list(productId);
    const allowed = new Set(existing.map(image => Number(image.id)));
    if (ids.length !== allowed.size || new Set(ids).size !== ids.length || ids.some(id => !allowed.has(id))) {
      return json({ message: "Danh sách phải chứa đầy đủ ảnh của sản phẩm, không trùng lặp" }, 400);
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
