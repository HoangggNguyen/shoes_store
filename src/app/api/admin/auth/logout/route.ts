import { type NextRequest } from "next/server";
import { getPool } from "@/server/db";
import { json, handleError } from "@/server/http";
import { requireAdmin } from "@/server/adminAuth";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const session = await requireAdmin(request);

    const pool = getPool();
    await pool.query("DELETE FROM admin_sessions WHERE id = ?", [session.id]);

    const isSecure = request.nextUrl.protocol === 'https:' || request.headers.get('x-forwarded-proto') === 'https';
    const response = json({ message: "Đăng xuất thành công" });
    response.cookies.set("admin_session", "", {
      httpOnly: true,
      secure: isSecure,
      sameSite: "lax",
      maxAge: 0,
      path: "/",
    });

    return response;
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}
