"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { formatVnd } from "@/lib/api";
import { ORDER_STATUSES, STATUS_LABELS, type OrderStatus } from "@/server/orderState";

type Row = { id: number; code: string; customer_name: string; phone: string; delivery_method: string; status: OrderStatus; total: number; created_at: string; viewed_at: string | null; item_count: number };

export default function OrderList() {
  const [rows, setRows] = useState<Row[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [q, setQ] = useState("");
  const [error, setError] = useState("");
  const limit = 20;

  const load = useCallback(async () => {
    const qs = new URLSearchParams({ page: String(page), limit: String(limit) });
    if (status) qs.set("status", status);
    if (from) qs.set("from", from);
    if (to) qs.set("to", to);
    if (q) qs.set("q", q);
    try {
      const res = await fetch(`/api/admin/orders?${qs}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
      setRows(data.items); setTotal(data.total); setError("");
    } catch (e) { setError((e as Error).message); }
  }, [page, status, from, to, q]);

  useEffect(() => {
    void load();
    const t = setInterval(() => { if (!document.hidden) void load(); }, 30_000);
    return () => clearInterval(t);
  }, [load]);

  const pages = Math.max(1, Math.ceil(total / limit));
  const pill: Record<OrderStatus, string> = { new: "info", confirmed: "warn", shipping: "warn", completed: "ok", cancelled: "bad" };
  return (
    <div>
      <div className="adm-head"><h1>Đơn hàng</h1></div>
      {error && <p className="notice bad" role="alert">{error}</p>}
      <div className="adm-card">
        <div className="adm-toolbar">
          <label className="field grow">Tìm kiếm<input type="search" placeholder="Mã đơn, SĐT hoặc tên khách" value={q} onChange={(e) => { setPage(1); setQ(e.target.value); }} /></label>
          <label className="field">Trạng thái
            <select value={status} onChange={(e) => { setPage(1); setStatus(e.target.value); }}>
              <option value="">Tất cả</option>
              {ORDER_STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
            </select>
          </label>
          <label className="field">Từ ngày<input type="date" value={from} onChange={(e) => { setPage(1); setFrom(e.target.value); }} /></label>
          <label className="field">Đến ngày<input type="date" value={to} onChange={(e) => { setPage(1); setTo(e.target.value); }} /></label>
        </div>
        <div className="adm-table-wrap">
          <table>
            <thead><tr><th>Mã đơn</th><th>Khách hàng</th><th>SĐT</th><th className="num">SL</th><th className="num">Tổng tiền</th><th>Trạng thái</th><th>Ngày đặt</th></tr></thead>
            <tbody>
              {rows.map((r) => {
                const unread = r.status === "new" && !r.viewed_at;
                return (
                  <tr key={r.id} style={{ fontWeight: unread ? 700 : 400 }}>
                    <td><Link href={`/admin/orders/${r.id}`}>{r.code}</Link>{unread && <span className="adm-pill info" style={{ marginLeft: 8 }}>Mới</span>}</td>
                    <td>{r.customer_name}</td><td>{r.phone}</td>
                    <td className="num">{r.item_count}</td>
                    <td className="num">{formatVnd(r.total)}</td>
                    <td><span className={`adm-pill ${pill[r.status]}`}>{STATUS_LABELS[r.status]}</span></td>
                    <td>{new Date(r.created_at).toLocaleString("vi-VN")}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {!rows.length && <div className="adm-empty">Không có đơn hàng phù hợp.</div>}
        </div>
        <div className="adm-foot">
          <span>{total} đơn hàng</span>
          <div className="pager">
            <button type="button" disabled={page <= 1} onClick={() => setPage(page - 1)}>‹</button>
            <button type="button" aria-current="page">{page}/{pages}</button>
            <button type="button" disabled={page >= pages} onClick={() => setPage(page + 1)}>›</button>
          </div>
        </div>
      </div>
    </div>
  );
}