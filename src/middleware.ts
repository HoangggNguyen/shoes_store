import { NextResponse, type NextRequest } from "next/server";

function validateCSRFOrigin(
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

export function middleware(request: NextRequest) {
  const { pathname, protocol } = request.nextUrl;

  // Protect /admin/* routes (except login)
  if (pathname.startsWith("/admin")) {
    // Allow /admin/login without session
    if (pathname === "/admin/login") {
      return NextResponse.next();
    }

    // All other /admin/* routes require session cookie
    const hasSession = request.cookies.has("admin_session");
    if (!hasSession) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  // Protect /api/admin/* routes (except auth/login)
  if (pathname.startsWith("/api/admin")) {
    // Allow /api/admin/auth/login without session
    if (pathname === "/api/admin/auth/login") {
      return NextResponse.next();
    }

    // All other /api/admin/* routes require session cookie
    const hasSession = request.cookies.has("admin_session");
    if (!hasSession) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // CSRF protection for state-changing methods
    const method = request.method;
    if (["POST", "PUT", "PATCH", "DELETE"].includes(method)) {
      const origin = request.headers.get("origin");
      const referer = request.headers.get("referer");
      const host = request.headers.get("host");

      if (!validateCSRFOrigin(origin, referer, host)) {
        return NextResponse.json(
          { message: "CSRF" },
          { status: 403 }
        );
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
