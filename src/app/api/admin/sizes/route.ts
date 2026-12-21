import type { NextRequest } from "next/server";
import type { RowDataPacket } from "mysql2/promise";
import { requireAdmin } from "@/server/adminAuth";
import { getPool } from "@/server/db";
import { handleError, json } from "@/server/http";

export const dynamic = "force-dynamic";

// Size list for the "Size còn hàng" checkboxes in the product form.
export async function GET(req: NextRequest) {
  try {
    await requireAdmin(req);
    const [sizes] = await getPool().query<RowDataPacket[]>("SELECT id, label, kind FROM sizes WHERE is_active = 1 ORDER BY sort_order, id");
    return json({ sizes });
  } catch (e) { return handleError(e); }
}
