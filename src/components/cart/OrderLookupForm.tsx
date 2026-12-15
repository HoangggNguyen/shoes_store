"use client";

import { useState } from "react";
import { formatVnd } from "@/lib/api";
import type { OrderLookupResult } from "@/lib/types";

const STATUS: Record<OrderLookupResult["status"], string> = {
  new: "Chờ xác nhận", confirmed: "Đã xác nhận", shipping: "Đang giao", completed: "Hoàn tất", cancelled: "Đã hủy",
};

export default function OrderLookupForm({ initialCode = "" }: { initialCode?: string }) {
  const [order, setOrder] = useState<OrderLookupResult | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setBusy(true); setError(""); setOrder(null);
    try {
      const qs = new URLSearchParams({ code: String(fd.get("code")), phone: String(fd.get("phone")) });
      const res = await fetch(`/api/orders/lookup?${qs}`);
      const data = (await res.json().catch(() => ({}))) as OrderLookupResult & { message?: string; fields?: Record<string, string> };
      if (!res.ok) throw new Error(Object.values(data.fields ?? {})[0] ?? data.message ?? "Không tra cứu được");
      setOrder(data);
    } catch (err) { setError((err as Error).message); } finally { setBusy(false); }
  }

  return (
    <div className="contact-grid">
      <form onSubmit={submit} noValidate>
        <label className="field">Mã đơn hàng<input name="code" defaultValue={initialCode} placeholder="SS-20261213-0001" required /></label>
        <label className="field">Số điện thoại đặt hàng<input name="phone" type="tel" required /></label>
        {error && <div className="notice bad" role="alert">{error}</div>}
        <button className="btn btn-primary" disabled={busy}>{busy ? "Đang tra cứu..." : "Tra cứu"}</button>
      </form>
      {order && (
        <div className="info-box">
          <h2>Đơn {order.code}</h2>
          <dl>
            <dt>Trạng thái</dt><dd>{STATUS[order.status]}</dd>
            <dt>Khách hàng</dt><dd>{order.customerName}</dd>
            <dt>Nhận hàng</dt><dd>{order.deliveryMethod === "pickup" ? "Nhận tại shop" : "Giao tận nơi (COD)"}</dd>
            <dt>Ngày đặt</dt><dd>{new Date(order.createdAt).toLocaleString("vi-VN")}</dd>
          </dl>
          <hr />
          {order.items.map((i, n) => <div className="cart-total" key={n}><span>{i.name} ({i.color}/{i.size}) × {i.quantity}</span><span>{formatVnd(i.unitPrice * i.quantity)}</span></div>)}
          <hr />
          <div className="cart-total"><strong>Tổng</strong><strong>{formatVnd(order.total)}</strong></div>
        </div>
      )}
    </div>
  );
}
