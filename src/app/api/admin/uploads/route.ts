import { type NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { json, handleError } from "@/server/http";
import { createImageStorage } from "@/server/storage/ImageStorage";
import { detectImageType } from "@/server/storage/magicBytes";
import { processImage } from "@/server/storage/processImage";
import { adminProductRepository } from "@/server/repositories";
import { assertCanAddImage, insertImageLimited } from "@/server/imageService";
import { z } from "zod";

export const dynamic = "force-dynamic";

// Browsers shrink photos before upload (src/lib/shrinkImage.ts). This is the fallback limit. The request
// limit for middleware is raised to 12 MB in next.config.mjs so a 10 MB file plus multipart headers fits.
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export async function POST(request: NextRequest) {
  try {
    await requireAdmin(request);

    const formData = await request.formData();
    const file = formData.get("file");
    const rawProductId = formData.get("productId");
    const productId = rawProductId === null ? null : z.coerce.number().int().positive().parse(rawProductId);
    if (productId !== null) {
      const product = await adminProductRepository.findById(productId);
      if (!product || product.deleted_at) return json({ message: "Sản phẩm không tìm thấy" }, 404);
    }

    if (productId !== null) await assertCanAddImage(productId);

    if (!file || !(file instanceof File)) {
      return json({ message: "No file provided", fields: { file: "Vui lòng chọn file" } }, 400);
    }

    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      return json(
        { message: "File quá lớn", fields: { file: "Ảnh tối đa 10MB" } },
        413
      );
    }

    // Read file buffer
    const buffer = Buffer.from(await file.arrayBuffer());

    // Detect image type from magic bytes
    const imageType = detectImageType(buffer);
    if (!imageType.valid) {
      return json(
        { message: "Invalid image file", fields: { file: "File phải là ảnh (JPEG, PNG hoặc WebP)" } },
        400
      );
    }

    // Save file
    let processed: Buffer;
    try {
      processed = await processImage(buffer);
    } catch (error) {
      console.warn("Invalid image upload:", error);
      return json({ message: "Ảnh không hợp lệ hoặc vượt kích thước cho phép" }, 400);
    }
    const storage = createImageStorage();
    const { url } = await storage.save(processed, "webp", file.name);
    if (productId !== null) {
      try {
        await insertImageLimited({ product_id: productId, url });
      } catch (error) {
        try { await storage.remove(url); }
        catch (cleanupError) { throw new AggregateError([error, cleanupError], "Không thể gắn ảnh hoặc xóa file tải lên"); }
        throw error;
      }
    }

    return json({ url }, 201);
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}
