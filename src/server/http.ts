import { NextResponse } from "next/server";
import { ZodError } from "zod";

export const json = (data: unknown, status = 200) => NextResponse.json(data, { status });

export function handleError(e: unknown) {
  if (e instanceof ZodError) {
    const fields: Record<string, string> = {};
    for (const i of e.issues) fields[i.path.join(".") || "_"] = i.message;
    return json({ message: "Dữ liệu không hợp lệ", fields }, 400);
  }
  console.error(e);
  return json({ message: "Lỗi máy chủ" }, 500);
}

export const notFound = (message = "Không tìm thấy") => json({ message }, 404);
