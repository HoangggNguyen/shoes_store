import type { NextRequest } from "next/server";
import { validateCSRFOrigin } from "@/server/adminAuth";
import { CART_COOKIE } from "@/server/cartService";
import { ApiError, handleError, json } from "@/server/http";
import { checkoutSchema, createOrder } from "@/server/orderService";
import { clientIp, createRateLimiter } from "@/server/rateLimit";

export const dynamic = "force-dynamic";

const limiter = createRateLimiter(10, 15 * 60 * 1000);

export async function POST(req: NextRequest) {
  try {
    if (!validateCSRFOrigin(req.headers.get("origin"), req.headers.get("referer"), req.headers.get("host"))) throw new ApiError(403, "Yêu cầu không hợp lệ");
    if (!limiter.take(clientIp(req))) throw new ApiError(429, "Bạn thao tác quá nhanh, vui lòng thử lại sau");
    const input = checkoutSchema.parse(await req.json().catch(() => ({})));
    // Honeypot: pretend success so bots learn nothing.
    if (input.website) return json({ code: "SS-00000000-0000" }, 201);
    const { code, summary } = await createOrder(req.cookies.get(CART_COOKIE)?.value, input);
    return json({ code, summary }, 201);
  } catch (e) { return handleError(e); }
}
