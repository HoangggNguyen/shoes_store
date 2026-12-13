import { catalogService } from "@/server/catalogService";
import { handleError, json, notFound } from "@/server/http";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, ctx: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await ctx.params;
    const res = await catalogService.related(slug);
    return res ? json(res) : notFound("Không tìm thấy sản phẩm");
  } catch (e) {
    return handleError(e);
  }
}
