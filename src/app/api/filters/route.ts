import { catalogService } from "@/server/catalogService";
import { handleError, json } from "@/server/http";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return json(await catalogService.filters());
  } catch (e) {
    return handleError(e);
  }
}
