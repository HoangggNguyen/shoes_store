"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { api } from "@/lib/api";
import type { ProductSummary } from "@/lib/types";

const CHIPS: { label: string; params: Record<string, string> }[] = [
  { label: "Tất cả", params: {} },
  { label: "Giày mới 100%", params: { condition: "NEW" } },
  { label: "Giày Used", params: { condition: "used" } },
  { label: "Dưới 1,5 triệu", params: { maxPrice: "1500000" } },
];

export default function FeaturedSection({ initial }: { initial: ProductSummary[] }) {
  const [active, setActive] = useState(0);
  const [items, setItems] = useState(initial);
  const [loading, setLoading] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const ctrl = new AbortController();
    setLoading(true);
    const params = new URLSearchParams({ limit: "12", ...CHIPS[active].params });
    api.listProducts(params, ctrl.signal)
      .then((r) => setItems(r.items))
      .catch((e) => { if (e.name !== "AbortError") setItems([]); })
      .finally(() => setLoading(false));
    return () => ctrl.abort();
  }, [active]);

  return (
    <section>
      <h2 className="section-title">Nổi bật</h2>
      <div className="chips" role="group" aria-label="Lọc nhanh">
        {CHIPS.map((c, i) => (
          <button key={c.label} type="button" className="chip" aria-pressed={i === active} onClick={() => setActive(i)}>{c.label}</button>
        ))}
      </div>
      {loading ? <div className="state">Đang tải...</div> : items.length === 0 ? <div className="state">Chưa có sản phẩm phù hợp.</div> : (
        <div className="grid">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      )}
      <p style={{ textAlign: "center", marginTop: 24 }}><Link className="btn" href="/products?inventory=all">Xem tất cả kho giày</Link></p>
    </section>
  );
}
