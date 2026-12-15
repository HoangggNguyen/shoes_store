"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatVnd } from "@/lib/api";
import { cartApi } from "@/lib/cartClient";
import type { CartView as Cart } from "@/lib/types";

const PROBLEM: Record<string, string> = {
  unavailable: "Sản phẩm đã ngừng bán",
  out_of_stock: "Đã hết hàng",
  insufficient_stock: "Không đủ hàng cho số lượng đã chọn",
};

export default function CartView() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [error, setError] = useState("");

  useEffect(() => { cartApi.get().then(setCart).catch((e) => setError(e.message)); }, []);

  async function run(fn: () => Promise<Cart>) {
    setError("");
    try { setCart(await fn()); } catch (e) { setError((e as Error).message); }
  }

  if (!cart) return <div className="state">{error || "Đang tải giỏ hàng..."}</div>;
  if (!cart.items.length) return (
    <div className="state">
      <p>Giỏ hàng của bạn đang trống.</p>
      <Link className="btn btn-primary" href="/products?inventory=all">Xem kho giày</Link>
    </div>
  );

  return (
    <div className="cart">
      <div>
        {error && <div className="notice bad" role="alert">{error}</div>}
        {cart.items.map((i) => (
          <div className="cart-line" key={i.id}>
            <img src={i.imageUrl} alt="" />
            <div className="cart-info">
              <Link href={`/products/${i.slug}`}><strong>{i.name}</strong></Link>
              <div className="muted">{i.color} · Size {i.size}</div>
              <div>{formatVnd(i.unitPrice)}{i.priceChanged && <span className="muted"> (giá khi thêm: <s>{formatVnd(i.addedPrice)}</s>)</span>}</div>
              {i.priceChanged && <div className="warn">Giá đã thay đổi kể từ lúc bạn thêm vào giỏ.</div>}
              {i.problem && <div className="warn">{PROBLEM[i.problem]}{i.stock > 0 && ` (còn ${i.stock})`}</div>}
            </div>
            <div className="qty" aria-label="Số lượng">
              <button type="button" aria-label="Giảm" disabled={i.quantity <= 1} onClick={() => run(() => cartApi.update(i.id, i.quantity - 1))}>−</button>
              <span>{i.quantity}</span>
              <button type="button" aria-label="Tăng" disabled={i.quantity >= i.stock} onClick={() => run(() => cartApi.update(i.id, i.quantity + 1))}>+</button>
            </div>
            <div className="cart-sum">{formatVnd(i.unitPrice * i.quantity)}</div>
            <button type="button" className="btn" aria-label={`Xóa ${i.name}`} onClick={() => run(() => cartApi.remove(i.id))}>Xóa</button>
          </div>
        ))}
      </div>
      <aside className="info-box cart-summary">
        <h2>Tóm tắt đơn hàng</h2>
        <div className="cart-total"><span>Tạm tính ({cart.count} sản phẩm)</span><strong>{formatVnd(cart.subtotal)}</strong></div>
        {!cart.canCheckout && <div className="notice bad">Vui lòng xử lý các sản phẩm có cảnh báo trước khi đặt hàng.</div>}
        <div className="cart-actions">
          {cart.canCheckout ? <Link className="btn btn-primary" href="/checkout">Đặt hàng</Link> : <button type="button" className="btn btn-primary" disabled>Đặt hàng</button>}
          <Link className="btn" href="/contact?cart=1">Liên hệ shop về giỏ hàng</Link>
        </div>
        <p className="muted" style={{ fontSize: 13 }}>Chưa thanh toán online. Shop sẽ gọi xác nhận đơn.</p>
      </aside>
    </div>
  );
}
