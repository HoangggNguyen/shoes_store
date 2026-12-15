import { type NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { json, handleError, notFound } from "@/server/http";
import { adminImageRepository } from "@/server/repositories";
import { assertCanRemoveImage } from "@/server/imageService";
import { createImageStorage } from "@/server/storage/ImageStorage";
import { z } from "zod";
import { getPool } from "@/server/db";
import type { RowDataPacket } from "mysql2";

export const dynamic = "force-dynamic";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ imageId: string }> }
) {
  try {
    await requireAdmin(request);
    const { imageId } = await context.params;
    const id = parseInt(imageId, 10);

    const image = await adminImageRepository.findById(id);
    if (!image) {
      return notFound("Ảnh không tìm thấy");
    }

    const body = z.object({
      color: z.string().trim().max(50).nullable().optional(),
      label: z.string().trim().max(100).nullable().optional(),
      sort_order: z.number().int().min(0).optional(),
    }).strict().parse(await request.json());
    
    await adminImageRepository.update(id, body);

    const updated = await adminImageRepository.findById(id);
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
  context: { params: Promise<{ imageId: string }> }
) {
  try {
    await requireAdmin(request);
    const { imageId } = await context.params;
    const id = parseInt(imageId, 10);

    const image = await adminImageRepository.findById(id);
    if (!image) {
      return notFound("Ảnh không tìm thấy");
    }

    await assertCanRemoveImage(image.product_id);

    if (image.url && image.url.startsWith("/uploads/")) {
      const [references] = await getPool().query<RowDataPacket[]>(
        `SELECT (SELECT COUNT(*) FROM product_images WHERE url = ? AND id <> ?)
          + (SELECT COUNT(*) FROM products WHERE thumbnail_url = ? AND id <> ?)
          + (SELECT COUNT(*) FROM product_variants WHERE image_url = ?)
          + (SELECT COUNT(*) FROM banners WHERE image_url = ?)
          + (SELECT COUNT(*) FROM brands WHERE logo_url = ?)
          + (SELECT COUNT(*) FROM site_settings WHERE logo_url = ?) AS total`,
        [image.url, id, image.url, image.product_id, image.url, image.url, image.url, image.url]
      );
      if (Number(references[0].total) > 0) return json({ message: "Ảnh đang được sử dụng ở nơi khác" }, 409);
      await createImageStorage().remove(image.url);
    }

    await getPool().execute("UPDATE products SET thumbnail_url = NULL WHERE id = ? AND thumbnail_url = ?", [image.product_id, image.url]);
    await adminImageRepository.delete(id);
    return json({ message: "Ảnh đã bị xóa" });
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}
