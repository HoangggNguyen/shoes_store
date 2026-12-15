import { cookies } from "next/headers";
import type { NextRequest, NextResponse } from "next/server";
import { addItem, addItemSchema, CART_COOKIE, CART_MAX_AGE, readCart, removeItem, removeItemSchema, tokenForCartId, updateItem, updateItemSchema } from "@/server/cartService";
import { ApiError, handleError, json } from "@/server/http";
import { validateCSRFOrigin } from "@/server/adminAuth";

export const dynamic = "force-dynamic";

function guard(req: NextRequest) {
  // Same-origin check for state-changing public requests.
  if (!validateCSRFOrigin(req.headers.get("origin"), req.headers.get("referer"), req.headers.get("host"))) throw new ApiError(403, "Yêu cầu không hợp lệ");
}

function setCookie(res: NextResponse, req: NextRequest, token: string) {
  const secure = req.nextUrl.protocol === "https:" || req.headers.get("x-forwarded-proto") === "https";
  res.cookies.set(CART_COOKIE, token, { httpOnly: true, secure, sameSite: "lax", maxAge: CART_MAX_AGE, path: "/" });
}

export async function GET() {
  try {
    return json(await readCart((await cookies()).get(CART_COOKIE)?.value));
  } catch (e) { return handleError(e); }
}

export async function POST(req: NextRequest) {
  try {
    guard(req);
    const input = addItemSchema.parse(await req.json().catch(() => ({})));
    const { cartId, view } = await addItem(req.cookies.get(CART_COOKIE)?.value, input);
    const res = json(view, 201);
    setCookie(res, req, await tokenForCartId(cartId));
    return res;
  } catch (e) { return handleError(e); }
}

export async function PATCH(req: NextRequest) {
  try {
    guard(req);
    return json(await updateItem(req.cookies.get(CART_COOKIE)?.value, updateItemSchema.parse(await req.json().catch(() => ({})))));
  } catch (e) { return handleError(e); }
}

export async function DELETE(req: NextRequest) {
  try {
    guard(req);
    const { itemId } = removeItemSchema.parse(await req.json().catch(() => ({})));
    return json(await removeItem(req.cookies.get(CART_COOKIE)?.value, itemId));
  } catch (e) { return handleError(e); }
}
