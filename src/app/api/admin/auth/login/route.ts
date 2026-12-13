import { type NextRequest } from "next/server";
import { z } from "zod";
import bcryptjs from "bcryptjs";
import { getPool } from "@/server/db";
import { json, handleError } from "@/server/http";
import crypto from "crypto";

export const dynamic = "force-dynamic";

// In-memory rate limiter: IP -> { failures: number, resetAt: Date }
const rateLimiter = new Map<string, { failures: number; resetAt: Date }>();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

function getClientIP(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function checkRateLimit(ip: string): boolean {
  const now = new Date();
  const record = rateLimiter.get(ip);

  if (!record || record.resetAt < now) {
    // Reset rate limiter
    rateLimiter.set(ip, { failures: 0, resetAt: new Date(now.getTime() + 15 * 60 * 1000) });
    return true; // Allow
  }

  if (record.failures >= 5) {
    return false; // Rate limited
  }

  return true; // Allow
}

function incrementFailure(ip: string) {
  const record = rateLimiter.get(ip);
  if (record) {
    record.failures++;
  }
}

function clearFailures(ip: string) {
  rateLimiter.delete(ip);
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIP(request);

    if (!checkRateLimit(ip)) {
      return json({ message: "Quá nhiều lần đăng nhập sai" }, 429);
    }

    const body = await request.json();
    const { email, password } = loginSchema.parse(body);

    const pool = getPool();
    const [rows] = await pool.query(
      "SELECT id, email, password_hash FROM admin_users WHERE email = ? AND is_active = 1",
      [email.toLowerCase()]
    );

    const user = (rows as any[])[0];

    if (!user || !(await bcryptjs.compare(password, user.password_hash))) {
      incrementFailure(ip);
      return json({ message: "Email hoặc mật khẩu không đúng" }, 401);
    }

    // Create session
    const sessionId = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    await pool.query(
      "INSERT INTO admin_sessions (id, admin_user_id, expires_at) VALUES (?, ?, ?)",
      [sessionId, user.id, expiresAt]
    );

    // Update last login
    await pool.query("UPDATE admin_users SET last_login_at = NOW() WHERE id = ?", [user.id]);

    // Clear rate limiter on success
    clearFailures(ip);

    // Set httpOnly cookie with Secure only on https
    const isSecure = request.nextUrl.protocol === 'https:' || request.headers.get('x-forwarded-proto') === 'https';
    const response = json({ message: "Đăng nhập thành công", user: { email: user.email } });
    response.cookies.set("admin_session", sessionId, {
      httpOnly: true,
      secure: isSecure,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60, // 7 days in seconds
      path: "/",
    });

    return response;
  } catch (e) {
    return handleError(e);
  }
}
