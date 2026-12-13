import { catalogService } from "@/server/catalogService";
import { handleError, json, notFound } from "@/server/http";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const s = await catalogService.siteSettings();
    return s ? json(s) : notFound();
  } catch (e) {
    return handleError(e);
  }
}
