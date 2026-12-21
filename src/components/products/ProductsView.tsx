"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { api } from "@/lib/api";
import type { Filters, ProductPage } from "@/lib/types";

const FILTER_KEYS = ["q", "brand", "category", "size", "condition", "gender", "minPrice", "maxPrice"] as const;

export default function ProductsView() {
  const router = useRouter();
  const sp = useSearchParams();
  const qs = sp.toString();

  const [data, setData] = useState<ProductPage | null>(null);
  const [filters, setFilters] = useState<Filters | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showFilter, setShowFilter] = useState(true);
  const [draft, setDraft] = useState<Record<string, string>>({});

  useEffect(() => { api.getFilters().then(setFilters).catch(() => {}); }, []);

  useEffect(() => {
    const d: Record<string, string> = {};
    FILTER_KEYS.forEach((k) => { d[k] = sp.get(k) ?? ""; });
    setDraft(d);
    const ctrl = new AbortController();
    const params = new URLSearchParams(qs);
    if (params.get("inventory")) { params.set("inventoryType", params.get("inventory")!); params.delete("inventory"); }
    setLoading(true);
    setError(null);
    api.listProducts(params, ctrl.signal)
      .then(setData)
      .catch((e) => { if (e.name !== "AbortError") setError(e.message); })
      .finally(() => setLoading(false));
    return () => ctrl.abort();
  }, [qs]); // eslint-disable-line react-hooks/exhaustive-deps

  const push = (mut: (p: URLSearchParams) => void) => {
    const p = new URLSearchParams(qs);
    mut(p);
    router.push(`/products?${p}`);
  };

  const apply = () => push((p) => {
    const keepAccessory = p.get("category") === "phu-kien";
    FILTER_KEYS.forEach((k) => (draft[k] ? p.set(k, draft[k]) : p.delete(k)));
    if (keepAccessory) p.set("category", "phu-kien"); // the category select is hidden on this page
    p.delete("page");
  });
  const reset = () => push((p) => {
    const keepAccessory = p.get("category") === "phu-kien";
    FILTER_KEYS.forEach((k) => p.delete(k));
    if (keepAccessory) p.set("category", "phu-kien"); // stay on the Phụ kiện page
    p.delete("page");
  });

  const set = (k: string, v: string) => setDraft((d) => ({ ...d, [k]: v }));
  const isAcc = sp.get("category") === "phu-kien";
  const page = data?.page ?? 1;
  const totalPages = data?.totalPages ?? 1;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter((n) => n === 1 || n === totalPages || Math.abs(n - page) <= 2);

  return (
    <div className="container">
      <div className="listing-head">
        <div>
          <span className="eyebrow">{isAcc ? "Phụ kiện" : "Kho giày"}</span>
          <h1>{isAcc ? "Phụ Kiện (Túi, áo, lót...)" : "Tất Cả Kho Giày"}</h1>
          <div style={{ color: "var(--muted)" }}>{data ? `${data.total} ${isAcc ? "sản phẩm" : "đôi trong kho"}` : ""}</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <select aria-label="Sắp xếp" className="btn" value={sp.get("sort") ?? "newest"}
            onChange={(e) => push((p) => { p.set("sort", e.target.value); p.delete("page"); })}>
            <option value="newest">Mới nhất</option>
            <option value="price_asc">Giá tăng dần</option>
            <option value="price_desc">Giá giảm dần</option>
            <option value="auth_score">Điểm kiểm định</option>
          </select>
          <button type="button" className="btn" onClick={() => setShowFilter((v) => !v)}>{showFilter ? "Ẩn bộ lọc" : "Hiện bộ lọc"}</button>
        </div>
      </div>

      <div className={`listing${showFilter ? "" : " no-filter"}`}>
        {showFilter && (
          <aside className="filter-panel">
            <h3>Bộ lọc</h3>
            <label className="field">Tìm kiếm<input value={draft.q ?? ""} onChange={(e) => set("q", e.target.value)} placeholder="Tên, mã, thương hiệu" /></label>
            <label className="field">Thương hiệu
              <select value={draft.brand ?? ""} onChange={(e) => set("brand", e.target.value)}>
                <option value="">Tất cả</option>
                {filters?.brands.map((b) => <option key={b.id} value={b.slug}>{b.name}</option>)}
              </select>
            </label>
            {!isAcc && <label className="field">Loại giày
              <select value={draft.category ?? ""} onChange={(e) => set("category", e.target.value)}>
                <option value="">Tất cả</option>
                {filters?.categories.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
              </select>
            </label>}
            <label className="field">Size
              <select value={draft.size ?? ""} onChange={(e) => set("size", e.target.value)}>
                <option value="">Tất cả</option>
                {filters?.sizes.filter((s) => (s.kind === "accessory") === isAcc).map((s) => <option key={s.label} value={s.label}>{s.label}</option>)}
              </select>
            </label>
            {!isAcc && <><label className="field">Tình trạng
              <select value={draft.condition ?? ""} onChange={(e) => set("condition", e.target.value)}>
                <option value="">Tất cả</option>
                <option value="used">Đã qua sử dụng</option>
                {filters?.conditions.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
              </select>
            </label>
            <label className="field">Giới tính
              <select value={draft.gender ?? ""} onChange={(e) => set("gender", e.target.value)}>
                <option value="">Tất cả</option>
                {filters?.genders.map((g) => <option key={g.code} value={g.code}>{g.label}</option>)}
              </select>
            </label></>}
            <label className="field">Giá từ<input type="number" min={0} value={draft.minPrice ?? ""} onChange={(e) => set("minPrice", e.target.value)} /></label>
            <label className="field">Giá đến<input type="number" min={0} value={draft.maxPrice ?? ""} onChange={(e) => set("maxPrice", e.target.value)} /></label>
            <div className="filter-actions">
              <button type="button" className="btn" onClick={reset}>Đặt lại</button>
              <button type="button" className="btn btn-primary" onClick={apply}>Áp dụng</button>
            </div>
          </aside>
        )}

        <div>
          {loading ? <div className="state">Đang tải...</div>
            : error ? <div className="state">Lỗi: {error}</div>
            : !data || data.items.length === 0 ? <div className="state">Không tìm thấy sản phẩm phù hợp.</div>
            : <div className="grid">{data.items.map((p) => <ProductCard key={p.id} p={p} />)}</div>}

          {data && totalPages > 1 && (
            <nav className="pager" aria-label="Phân trang">
              {pages.map((n, i) => (
                <span key={n} style={{ display: "contents" }}>
                  {i > 0 && n - pages[i - 1] > 1 && <span>…</span>}
                  <button type="button" aria-current={n === page ? "page" : undefined}
                    onClick={() => { push((p) => p.set("page", String(n))); window.scrollTo({ top: 0 }); }}>{n}</button>
                </span>
              ))}
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
