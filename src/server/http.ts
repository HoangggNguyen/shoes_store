import { NextResponse } from "next/server";
import { ZodError } from "zod";

export const json = (data: unknown, status = 200) => NextResponse.json(data, { status });

export class ApiError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

export function handleError(e: unknown) {
  if (e instanceof ApiError) return json({ message: e.message }, e.status);
  if (e instanceof Error && e.message.startsWith("401:")) return json({ message: "Unauthorized" }, 401);
  if (e instanceof ZodError) {
    const fields: Record<string, string> = {};
    for (const i of e.issues) fields[i.path.join(".") || "_"] = i.message;
    return json({ message: "Dữ liệu không hợp lệ", fields }, 400);
  }
  if (typeof e === "object" && e !== null && "code" in e) {
    if (e.code === "ER_DUP_ENTRY") return json({ message: "Dữ liệu đã tồn tại" }, 409);
    if (e.code === "ER_NO_REFERENCED_ROW_2") return json({ message: "Dữ liệu liên quan không tồn tại" }, 400);
    if (e.code === "ER_ROW_IS_REFERENCED_2") return json({ message: "Dữ liệu đang được sử dụng" }, 409);
  }
  console.error(e);
  return json({ message: "Lỗi máy chủ" }, 500);
}

export const notFound = (message = "Không tìm thấy") => json({ message }, 404);
