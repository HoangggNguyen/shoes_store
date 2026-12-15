"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { formatVnd } from "@/lib/api";
import { cartApi } from "@/lib/cartClient";
import type { CartView } from "@/lib/types";

export default function CheckoutForm() {
  const router = useRouter();
  const [cart, setCart] = useState<CartView | null>(null);
  const [method, setMethod] = useState<"delivery" | "pickup">("delivery");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => { cartApi.get().then(setCart).catch((e) => setError(e.message)); }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setBusy(true); setErrors({}); setError("");
    try {
      const res = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...fd, deliveryMethod: method }) });
      const data = (await res.json().catch(() => ({}))) as { code?: string; summary?: unknown; message?: string; fields?: Record<string, string> };
      if (!res.ok) { setErrors(data.fields ?? {}); throw new Error(data.message ?? "Đặt hàng thất bại"); }
      // Kept in this tab only so the success page can offer the Zalo button; never sent to the server again.
      try { sessionStorage.setItem(`order:${data.code}`, JSON.stringify(data.summary)); } catch {}
      window.dispatchEvent(new CustomEvent("cart:changed", { detail: 0 }));
      router.push(`/order/success?code=${encodeURIComponent(data.code!)}`);
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  if (!cart) return <div className="state">{error || "Đang tải..."}</div>;
  if (!cart.items.length) return <div className="state"><p>Giỏ hàng trống.</p><Link className="btn btn-primary" href="/products?inventory=all">Xem kho giày</Link></div>;

  return (
    <div className="cart">
      <form onSubmit={submit} noValidate className="checkout-form">
        <div className="notice ok">Chưa thanh toán online. Shop sẽ gọi điện xác nhận đơn hàng.</div>
        <label className="field">Họ tên *<input name="customerName" autoComplete="name" required />{errors.customerName && <span className="err">{errors.customerName}</span>}</label>
        <label className="field">Số điện thoại *<input name="phone" type="tel" autoComplete="tel" required />{errors.phone && <span className="err">{errors.phone}</span>}</label>
        <label className="field">Email<input name="email" type="email" autoComplete="email" />{errors.email && <span className="err">{errors.email}</span>}</label>
        <fieldset className="field" style={{ border: 0, padding: 0 }}>
          <legend>Hình thức nhận hàng</legend>
          <div className="opts">
            <button type="button" className="opt" aria-pressed={method === "delivery"} onClick={() => setMethod("delivery")}>Giao tận nơi (COD)</button>
            <button type="button" className="opt" aria-pressed={method === "pickup"} onClick={() => setMethod("pickup")}>Nhận tại shop</button>
          </div>
        </fieldset>
        <label className="field">{method === "delivery" ? "Địa chỉ giao hàng *" : "Ghi chú địa chỉ (không bắt buộc)"}<input name="address" autoComplete="street-address" />{errors.address && <span className="err">{errors.address}</span>}</label>
        <label className="field">Ghi chú<textarea name="note" rows={3} />{errors.note && <span className="err">{errors.note}</span>}</label>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }} />
        {error && <div className="notice bad" role="alert">{error}</div>}
        <button className="btn btn-primary" disabled={busy || !cart.canCheckout}>{busy ? "Đang đặt hàng..." : "Xác nhận đặt hàng"}</button>
        {!cart.canCheckout && <div className="notice bad">Giỏ hàng có sản phẩm hết hàng hoặc không đủ số lượng. <Link href="/cart"><u>Kiểm tra giỏ hàng</u></Link></div>}
      </form>
      <aside className="info-box cart-summary">
        <h2>Đơn hàng của bạn</h2>
        {cart.items.map((i) => <div className="cart-total" key={i.id}><span>{i.name} ({i.color}/{i.size}) × {i.quantity}</span><span>{formatVnd(i.unitPrice * i.quantity)}</span></div>)}
        <hr />
        <div className="cart-total"><strong>Tổng</strong><strong>{formatVnd(cart.subtotal)}</strong></div>
        <Link className="btn" href="/contact?cart=1">Liên hệ shop thay vì đặt hàng</Link>
      </aside>
    </div>
  );
}
