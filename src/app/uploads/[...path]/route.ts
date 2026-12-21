import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { handleError, notFound } from "@/server/http";
import { UPLOAD_ROOT } from "@/server/storage/ImageStorage";
import { parseUploadUrl } from "@/server/storage/uploadPath";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const mimeTypes: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

// Serves /uploads/YYYY/MM/<uuid>.<ext> and legacy /uploads/<uuid>.<ext>. Anything else is 404.
export async function GET(_request: Request, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  const parsed = parseUploadUrl(`/uploads/${path.join("/")}`);
  if (!parsed) return notFound();

  try {
    const data = await readFile(join(UPLOAD_ROOT, ...parsed.segments));
    return new Response(data, {
      headers: {
        "Content-Type": mimeTypes[parsed.ext],
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return notFound();
    return handleError(error);
  }
}
