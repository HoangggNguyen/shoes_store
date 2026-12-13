import { type NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { json, handleError, notFound } from "@/server/http";
import { adminImageRepository } from "@/server/repositories";
import { createImageStorage } from "@/server/storage/ImageStorage";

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

    const body = await request.json();
    
    await adminImageRepository.update(id, {
      color: body.color !== undefined ? body.color : undefined,
      label: body.label !== undefined ? body.label : undefined,
      sort_order: body.sort_order !== undefined ? body.sort_order : undefined,
    });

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

    // Delete file if it's under /uploads/
    if (image.url && image.url.startsWith("/uploads/")) {
      try {
        const storage = createImageStorage();
        await storage.remove(image.url);
      } catch (err) {
        console.warn("Failed to delete file from storage:", err);
      }
    }

    await adminImageRepository.delete(id);
    return json({ message: "Ảnh đã bị xóa" });
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}
