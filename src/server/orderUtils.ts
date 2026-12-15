// Pure helpers for orders (unit-tested, no DB access).

export function normalizePhone(raw: string): string {
  let d = raw.replace(/[\s.\-()]/g, "");
  if (d.startsWith("+84")) d = "0" + d.slice(3);
  else if (d.startsWith("84") && d.length === 11) d = "0" + d.slice(2);
  return d;
}

export const isVnPhone = (phone: string) => /^0(3|5|7|8|9)\d{8}$/.test(phone);

/** Order codes use the Vietnam calendar day (UTC+7): SS-YYYYMMDD-NNNN. */
export function orderCodePrefix(date: Date): string {
  const vn = new Date(date.getTime() + 7 * 3600 * 1000);
  return `SS-${vn.toISOString().slice(0, 10).replace(/-/g, "")}-`;
}

export function formatOrderCode(date: Date, seq: number): string {
  return `${orderCodePrefix(date)}${String(seq).padStart(4, "0")}`;
}

/** Next sequence number given the highest existing code of the same day (or null). */
export function nextOrderSeq(lastCode: string | null | undefined): number {
  const m = lastCode?.match(/-(\d+)$/);
  return m ? Number(m[1]) + 1 : 1;
}
