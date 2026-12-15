import type { NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { listOrders, orderCounters, orderListSchema } from "@/server/adminOrderService";
import { handleError, json } from "@/server/http";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    await requireAdmin(req);
    const sp = req.nextUrl.searchParams;
    const filters = orderListSchema.parse(Object.fromEntries(["status", "from", "to", "q", "page", "limit"].map((k) => [k, sp.get(k)])));
    const [list, counters] = await Promise.all([listOrders(filters), orderCounters()]);
    return json({ ...list, counters });
  } catch (e) { return handleError(e); }
}
