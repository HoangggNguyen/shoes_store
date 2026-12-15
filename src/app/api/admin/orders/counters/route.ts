import type { NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { orderCounters } from "@/server/adminOrderService";
import { handleError, json } from "@/server/http";

export const dynamic = "force-dynamic";

// Polled every 30s by the admin sidebar and the orders page.
export async function GET(req: NextRequest) {
  try {
    await requireAdmin(req);
    return json(await orderCounters());
  } catch (e) { return handleError(e); }
}
