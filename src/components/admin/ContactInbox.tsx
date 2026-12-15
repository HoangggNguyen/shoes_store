"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

type Status = "new" | "read" | "handled";
type Msg = { id: number; name: string; phone: string | null; email: string | null; message: string; status: Status; created_at: string; product_name: string | null; product_slug: string | null };
const LABEL: Record<Status, string> = { new: "Chưa đọc", read: "Đã đọc", handled: "Đã xử lý" };

export default function ContactInbox() {
  const [items, setItems] = useState<Msg[]>([]);
  const [filter, setFilter] = useState<"" | Status>("");
  const [unread, setUnread] = useState(0);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");
  const limit = 20;

  const load = useCallback(async () => {
    const qs = new URLSearchParams({ page: String(page), limit: String(limit) });
    if (filter) qs.set("status", filter);
    try {
      const res = await fetch(`/api/admin/contacts?${qs}`);
      const d = await res.json();
      if (!res.ok) throw new Error(d.message || `HTTP ${res.status}`);
      setItems(d.items); setUnread(d.unread); setTotal(d.total); setError("");
    } catch (e) { setError((e as Error).message); }
  }, [filter, page]);
  useEffect(() => { void load(); }, [load]);

  async function mark(id: number, status: Status) {
    try {
      const res = await fetch(`/api/admin/contacts/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
      const d = await res.json();
      if (!res.ok) throw new Error(d.message || `HTTP ${res.status}`);
      await load();
    } catch (e) { setError((e as Error).message); }
  }

  const pages = Math.max(1, Math.ceil(total / limit));
  return (
    <div>
      <h1>Liên hệ {unread > 0 && <small>({unread} chưa đọc)</small>}</h1>
      {error && <p className="notice bad" role="alert">{error}</p>}
      <div className="chips">
        {([["", "Tất cả"], ["new", "Chưa đọc"], ["read", "Đã đọc"], ["handled", "Đã xử lý"]] as const).map(([v, l]) => (
          <button key={v} type="button" className="chip" aria-pressed={filter === v} onClick={() => { setPage(1); setFilter(v); }}>{l}</button>
        ))}
      </div>
      {items.map((m) => (
        <article key={m.id} className="info-box" style={{ fontWeight: m.status === "new" ? 700 : 400 }}>
          <header style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <span>{m.name} {m.phone && `· ${m.phone}`} {m.email && `· ${m.email}`}</span>
            <span className="muted">{LABEL[m.status]} · {new Date(m.created_at).toLocaleString("vi-VN")}</span>
          </header>
          {m.product_name && <p className="muted">Sản phẩm: <Link href={`/products/${m.product_slug}`}><u>{m.product_name}</u></Link></p>}
          <p style={{ whiteSpace: "pre-wrap" }}>{m.message}</p>
          <div className="buy">
            {m.status !== "read" && m.status !== "handled" && <button type="button" className="btn" onClick={() => mark(m.id, "read")}>Đánh dấu đã đọc</button>}
            {m.status !== "handled" && <button type="button" className="btn btn-primary" onClick={() => mark(m.id, "handled")}>Đã xử lý</button>}
            {m.status !== "new" && <button type="button" className="btn" onClick={() => mark(m.id, "new")}>Đánh dấu chưa đọc</button>}
          </div>
        </article>
      ))}
      {!items.length && <p className="state">Không có tin nhắn.</p>}
      <div className="pager">
        <button type="button" disabled={page <= 1} onClick={() => setPage(page - 1)}>‹</button>
        <button type="button" aria-current="page">{page}/{pages}</button>
        <button type="button" disabled={page >= pages} onClick={() => setPage(page + 1)}>›</button>
      </div>
    </div>
  );
}
