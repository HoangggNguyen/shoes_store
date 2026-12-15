"use client";

import { useCallback, useEffect, useState } from "react";
import { formatVnd } from "@/lib/api";
import { allowedNext, STATUS_LABELS, type OrderStatus } from "@/server/orderState";

type Order = { id: number; code: string; customer_name: string; phone: string; email: string | null; address: string; note: string | null; admin_note: string | null; delivery_method: string; status: OrderStatus; subtotal: number; total: number; created_at: string };
type Item = { id: number; product_name: string; size: string; color: string; unit_price: number; quantity: number };
type History = { id: number; from_status: OrderStatus | null; to_status: OrderStatus; note: string | null; created_at: string; admin_email: string | null };

export default function OrderDetail({ id }: { id: number }) {
  const [data, setData] = useState<{ order: Order; items: Item[]; history: History[] } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [adminNote, setAdminNote] = useState("");
  const [saved, setSaved] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/admin/orders/${id}`);
      const d = await res.json();
      if (!res.ok) throw new Error(d.message || `HTTP ${res.status}`);
      setData(d); setAdminNote(d.order.admin_note ?? "");
    } catch (e) { setError((e as Error).message); }
  }, [id]);
  useEffect(() => { void load(); }, [load]);

  async function change(status: OrderStatus) {
    if (status === "cancelled" && !window.confirm("Hủy đơn hàng này?")) return;
    setBusy(true); setError("");
    try {
      const res = await fetch(`/api/admin/orders/${id}/status`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status, note }) });
      const d = await res.json();
      if (!res.ok) throw new Error(d.message || `HTTP ${res.status}`);
      setNote(""); await load();
    } catch (e) { setError((e as Error).message); } finally { setBusy(false); }
  }

  async function saveNote() {
    setBusy(true); setError(""); setSaved(false);
    try {
      const res = await fetch(`/api/admin/orders/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ adminNote }) });
      const d = await res.json();
      if (!res.ok) throw new Error(d.message || `HTTP ${res.status}`);
      setSaved(true);
    } catch (e) { setError((e as Error).message); } finally { setBusy(false); }
  }

  if (!data) return <p>{error || "Đang tải..."}</p>;
  const { order: o, items, history } = data;
  const next = allowedNext(o.status);

  return (
    <div className="order-print">
      <div className="no-print"><a href="/admin/orders"><u>← Danh sách đơn</u></a></div>
      <h1>Đơn {o.code} <small>({STATUS_LABELS[o.status]})</small></h1>
      {error && <p className="notice bad" role="alert">{error}</p>}
      <div className="info-box">
        <dl>
          <dt>Khách hàng</dt><dd>{o.customer_name}</dd>
          <dt>Điện thoại</dt><dd>{o.phone}</dd>
          {o.email && <><dt>Email</dt><dd>{o.email}</dd></>}
          <dt>Nhận hàng</dt><dd>{o.delivery_method === "pickup" ? "Nhận tại shop" : "Giao tận nơi (COD)"}</dd>
          <dt>Địa chỉ</dt><dd>{o.address}</dd>
          {o.note && <><dt>Ghi chú khách</dt><dd>{o.note}</dd></>}
          <dt>Ngày đặt</dt><dd>{new Date(o.created_at).toLocaleString("vi-VN")}</dd>
        </dl>
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead><tr style={{ textAlign: "left" }}><th>Sản phẩm</th><th>Màu</th><th>Size</th><th>Đơn giá</th><th>SL</th><th>Thành tiền</th></tr></thead>
        <tbody>{items.map((i) => <tr key={i.id} style={{ borderTop: "1px solid var(--border)" }}><td>{i.product_name}</td><td>{i.color}</td><td>{i.size}</td><td>{formatVnd(i.unit_price)}</td><td>{i.quantity}</td><td>{formatVnd(i.unit_price * i.quantity)}</td></tr>)}</tbody>
        <tfoot><tr><td colSpan={5} style={{ textAlign: "right" }}><strong>Tổng</strong></td><td><strong>{formatVnd(o.total)}</strong></td></tr></tfoot>
      </table>

      <div className="no-print">
        <h2>Xử lý đơn</h2>
        {next.length === 0 ? <p className="muted">Đơn ở trạng thái cuối, không thể đổi.</p> : (
          <>
            <label className="field">Ghi chú thay đổi (tùy chọn)<input value={note} maxLength={500} onChange={(e) => setNote(e.target.value)} /></label>
            <div className="buy">
              {next.map((s) => <button key={s} type="button" className={s === "cancelled" ? "btn" : "btn btn-primary"} disabled={busy} onClick={() => change(s)}>{s === "cancelled" ? "Hủy đơn" : `Chuyển: ${STATUS_LABELS[s]}`}</button>)}
            </div>
            {o.status === "new" && <p className="muted">Tồn kho được trừ khi bạn xác nhận đơn.</p>}
          </>
        )}
        <h2>Ghi chú nội bộ</h2>
        <textarea rows={3} style={{ width: "100%" }} value={adminNote} maxLength={2000} onChange={(e) => { setAdminNote(e.target.value); setSaved(false); }} />
        <div className="buy">
          <button type="button" className="btn" disabled={busy} onClick={saveNote}>Lưu ghi chú</button>
          <button type="button" className="btn" onClick={() => window.print()}>In đơn</button>
          {saved && <span className="notice ok">Đã lưu</span>}
        </div>
      </div>

      <h2>Lịch sử trạng thái</h2>
      <ul>
        {history.map((h) => <li key={h.id}>{new Date(h.created_at).toLocaleString("vi-VN")}: {h.from_status ? `${STATUS_LABELS[h.from_status]} → ` : ""}{STATUS_LABELS[h.to_status]} {h.admin_email ? `(${h.admin_email})` : "(khách)"}{h.note ? ` - ${h.note}` : ""}</li>)}
      </ul>
    </div>
  );
}
