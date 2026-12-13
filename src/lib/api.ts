import type { Filters, ProductPage } from "./types";

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(((await res.json().catch(() => ({}))) as { message?: string }).message ?? `HTTP ${res.status}`);
  return res.json() as Promise<T>;
}

export const formatVnd = (n: number) => new Intl.NumberFormat("vi-VN").format(n) + " ₫";

export const api = {
  listProducts: (params: URLSearchParams, signal?: AbortSignal) => getJson<ProductPage>(`/api/products?${params}`, signal),
  getFilters: () => getJson<Filters>("/api/filters"),
  async sendContact(body: Record<string, string | undefined>) {
    const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = (await res.json().catch(() => ({}))) as { message?: string; fields?: Record<string, string> };
    if (!res.ok) throw Object.assign(new Error(data.message ?? "Gửi thất bại"), { fields: data.fields });
    return data;
  },
};
