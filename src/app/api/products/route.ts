import { catalogService } from "@/server/catalogService";
import { handleError, json } from "@/server/http";
import { listQuerySchema } from "@/server/query";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const params = Object.fromEntries(new URL(req.url).searchParams);
    return json(await catalogService.listProducts(listQuerySchema.parse(params)));
  } catch (e) {
    return handleError(e);
  }
}
