import type { NextRequest } from "next/server";
import { ApiError, handleError, json } from "@/server/http";
import { lookupOrder, lookupSchema } from "@/server/orderService";
import { clientIp, createRateLimiter } from "@/server/rateLimit";

export const dynamic = "force-dynamic";

const limiter = createRateLimiter(10, 15 * 60 * 1000);

export async function GET(req: NextRequest) {
  try {
    if (!limiter.take(clientIp(req))) throw new ApiError(429, "Bạn tra cứu quá nhanh, vui lòng thử lại sau");
    const sp = req.nextUrl.searchParams;
    const input = lookupSchema.parse({ code: sp.get("code") ?? "", phone: sp.get("phone") ?? "" });
    const order = await lookupOrder(input);
    if (!order) return json({ message: "Không tìm thấy đơn hàng khớp mã và số điện thoại" }, 404);
    return json(order);
  } catch (e) { return handleError(e); }
}
