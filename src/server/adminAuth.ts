import { type NextRequest, NextResponse } from "next/server";
import { getPool } from "./db";
import { json } from "./http";

export interface AdminSession {
  id: string;
  admin_user_id: number;
  user: {
    id: number;
    email: string;
    name: string;
  };
}

export async function getAdminFromToken(
  sessionId: string
): Promise<AdminSession | null> {
  const pool = getPool();
  const [rows] = await pool.query(
    `SELECT s.id, s.admin_user_id, s.expires_at,
            u.id as user_id, u.email, u.name
     FROM admin_sessions s
     JOIN admin_users u ON u.id = s.admin_user_id
     WHERE s.id = ? AND s.expires_at > NOW()`,
    [sessionId]
  );

  const row = (rows as any[])[0];
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    admin_user_id: row.admin_user_id,
    user: {
      id: row.user_id,
      email: row.email,
      name: row.name,
    },
  };
}

export async function requireAdmin(req: NextRequest): Promise<AdminSession> {
  const sessionId = req.cookies.get("admin_session")?.value;

  if (!sessionId) {
    throw new Error("401: No session");
  }

  const session = await getAdminFromToken(sessionId);
  if (!session) {
    throw new Error("401: Invalid or expired session");
  }

  return session;
}

export function validateCSRFOrigin(
  origin: string | null,
  referer: string | null,
  host: string | null
): boolean {
  if (!host) return false;

  // Try origin header first, then referer
  const urlString = origin || referer;
  if (!urlString) return false;

  try {
    const url = new URL(urlString);
    return url.host === host;
  } catch {
    return false;
  }
}

type AdminHandler = (req: NextRequest, ctx: any) => Promise<NextResponse>;

export function withAdmin(handler: AdminHandler): AdminHandler {
  return async (req: NextRequest, ctx: any) => {
    try {
      const session = await requireAdmin(req);
      ctx.session = session;
      return await handler(req, ctx);
    } catch (e) {
      if (e instanceof Error && e.message.includes("401")) {
        return json({ message: "Unauthorized" }, 401);
      }
      throw e;
    }
  };
}
