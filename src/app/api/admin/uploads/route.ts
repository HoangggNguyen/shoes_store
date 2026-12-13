import { type NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { json, handleError } from "@/server/http";
import { createImageStorage } from "@/server/storage/ImageStorage";
import { detectImageType } from "@/server/storage/magicBytes";

export const dynamic = "force-dynamic";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export async function POST(request: NextRequest) {
  try {
    await requireAdmin(request);

    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return json({ message: "No file provided", fields: { file: "Vui lòng chọn file" } }, 400);
    }

    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      return json(
        { message: "File quá lớn", fields: { file: "File phải nhỏ hơn 5MB" } },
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
    const storage = createImageStorage();
    const { url } = await storage.save(buffer, imageType.ext);

    return json({ url }, 201);
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}
