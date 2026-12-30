"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cartApi } from "@/lib/cartClient";

const KEY = "shoes-theme";

export default function Header({ siteName }: { siteName: string }) {
  const [dark, setDark] = useState(false);
  const [count, setCount] = useState(0);
  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);
  useEffect(() => {
    cartApi.get().then((c) => setCount(c.count)).catch(() => {});
    return cartApi.onChange(setCount);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try { localStorage.setItem(KEY, next ? "dark" : "light"); } catch {}
  };

  // Text links and the two icon buttons are separate groups, so a phone can put the links on their own row.
  return (
    <header className="site-header">
      <div className="container row">
        <Link href="/" className="logo">
          {siteName.split(" - ")[0]}
          <small>Nền tảng mua bán giày chính hãng</small>
        </Link>
        <nav className="nav" aria-label="Chính">
          <div className="nav-links">
            <Link href="/products?inventory=all">Kho giày</Link>
            <Link href="/products?category=phu-kien" title="Túi, áo, lót...">Phụ Kiện</Link>
            <Link href="/order/lookup">Tra cứu đơn</Link>
            <Link href="/contact">Liên hệ</Link>
          </div>
          <div className="nav-icons">
            <Link href="/cart" className="cart-link" aria-label={`Giỏ hàng, ${count} sản phẩm`}>
              🛒{count > 0 && <span className="cart-count">{count}</span>}
            </Link>
            <button type="button" onClick={toggle} aria-label={dark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"}>
              {dark ? "☀️" : "🌙"}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
