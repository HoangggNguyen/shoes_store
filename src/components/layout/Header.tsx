"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "shoes-theme";

export default function Header({ siteName }: { siteName: string }) {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try { localStorage.setItem(KEY, next ? "dark" : "light"); } catch {}
  };

  return (
    <header className="site-header">
      <div className="container row">
        <Link href="/" className="logo">
          {siteName.split(" - ")[0]}
          <small>Nền tảng mua bán giày chính hãng</small>
        </Link>
        <nav className="nav" aria-label="Chính">
          <Link href="/products?inventory=all">Kho giày</Link>
          <Link href="/contact">Liên hệ</Link>
          <button type="button" onClick={toggle} aria-label={dark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"}>
            {dark ? "☀️" : "🌙"}
          </button>
        </nav>
      </div>
    </header>
  );
}
