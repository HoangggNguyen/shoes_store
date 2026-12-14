import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { handleError, notFound } from "@/server/http";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const mimeTypes: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

export async function GET(_request: Request, context: { params: Promise<{ filename: string }> }) {
  const { filename } = await context.params;
  const match = /^([a-f0-9-]{36})\.(jpg|png|webp)$/.exec(filename);
  if (!match) return notFound();

  try {
    const data = await readFile(join(process.cwd(), "public", "uploads", filename));
    return new Response(data, {
      headers: {
        "Content-Type": mimeTypes[match[2]],
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return notFound();
    return handleError(error);
  }
}
