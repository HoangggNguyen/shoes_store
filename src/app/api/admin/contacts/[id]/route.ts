import type { NextRequest } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/server/adminAuth";
import { getPool } from "@/server/db";
import { handleError, json, notFound } from "@/server/http";

export const dynamic = "force-dynamic";

const schema = z.object({ status: z.enum(["new", "read", "handled"]) });

export async function PATCH(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin(req);
    const id = Number((await ctx.params).id);
    if (!Number.isSafeInteger(id) || id < 1) return notFound();
    const { status } = schema.parse(await req.json().catch(() => ({})));
    // read_at keeps the first time the message was opened; back to 'new' clears it.
    const [res] = await getPool().execute<any>(
      "UPDATE contact_messages SET status = ?, read_at = CASE WHEN ? = 'new' THEN NULL ELSE COALESCE(read_at, NOW()) END WHERE id = ?",
      [status, status, id],
    );
    if (!res.affectedRows) return notFound();
    return json({ id, status });
  } catch (e) { return handleError(e); }
}
