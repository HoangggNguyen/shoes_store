"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Product = { id: number; name: string; brand_name: string; price: number; total_stock: number; is_active: number; thumbnail_url: string | null };
type Result = { items: Product[]; total: number; page: number; limit: number };
type Ref = { id: number; name: string };

export default function AdminProductList({ type = "shoe" }: { type?: "shoe" | "accessory" }) {
  const accessory = type === "accessory";
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [brands, setBrands] = useState<Ref[]>([]);
  const [categories, setCategories] = useState<Ref[]>([]);
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [active, setActive] = useState("all");
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    Promise.all(["brands", "categories"].map(async endpoint => {
      const res = await fetch(`/api/admin/${endpoint}`);
      if (!res.ok) throw new Error(`Không thể tải ${endpoint} (HTTP ${res.status})`);
      return res.json();
    })).then(([b, c]) => { setBrands(b.brands); setCategories(c.categories); })
      .catch(e => setError(e instanceof Error ? e.message : "Không thể tải bộ lọc"));
  }, []);

  // Search runs 350ms after the user stops typing.
  useEffect(() => {
    const t = setTimeout(() => { setPage(1); setSearch(query.trim()); }, 350);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    const controller = new AbortController();
    setError("");
    const params = new URLSearchParams({ q: search, page: String(page) });
    if (brand) params.set("brand", brand);
    if (category) params.set("category", category);
    params.set("active", active);
    params.set("type", type);
    fetch(`/api/admin/products?${params}`, { signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error(`Không thể tải sản phẩm (HTTP ${response.status})`);
        return response.json();
      })
      .then(setData)
      .catch(e => { if (!controller.signal.aborted) setError(e instanceof Error ? e.message : "Không thể tải sản phẩm"); });
    return () => controller.abort();
  }, [search, page, brand, category, active, revision, type]);

  async function remove(id: number) {
    if (!window.confirm("Xóa sản phẩm này khỏi cửa hàng?")) return;
    try {
      const response = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || `HTTP ${response.status}`);
      setRevision(value => value + 1);
    } catch (e) { setError(e instanceof Error ? e.message : "Không thể xóa sản phẩm"); }
  }

  const pages = data ? Math.max(1, Math.ceil(data.total / data.limit)) : 1;
  return (
    <div>
      <div className="adm-head">
        <h1>{accessory ? "Phụ kiện" : "Giày"}</h1>
        <Link className="btn btn-primary" href={accessory ? "/admin/products/new?type=accessory" : "/admin/products/new"}>{accessory ? "+ Thêm phụ kiện" : "+ Thêm giày"}</Link>
      </div>
      {error && <p role="alert" className="notice bad">{error}</p>}
      <div className="adm-card">
        <div className="adm-toolbar">
          <label className="field grow">Tìm kiếm<input type="search" placeholder="Tên hoặc mã sản phẩm" value={query} onChange={e => setQuery(e.target.value)} /></label>
          <label className="field">Thương hiệu<select value={brand} onChange={e => { setPage(1); setBrand(e.target.value); }}><option value="">Tất cả</option>{brands.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
          {!accessory && <label className="field">Loại giày<select value={category} onChange={e => { setPage(1); setCategory(e.target.value); }}><option value="">Tất cả</option>{categories.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>}
          <label className="field">Trạng thái<select value={active} onChange={e => { setPage(1); setActive(e.target.value); }}><option value="all">Tất cả</option><option value="1">Hiển thị</option><option value="0">Đã ẩn</option></select></label>
        </div>
        <div className="adm-table-wrap">
          <table>
            <thead><tr><th>Ảnh</th><th>Sản phẩm</th><th>Thương hiệu</th><th className="num">Giá</th><th className="num">Tồn kho</th><th>Trạng thái</th><th className="actions">Thao tác</th></tr></thead>
            <tbody>
              {data?.items.map(p => <tr key={p.id}>
                <td>{p.thumbnail_url ? <img className="adm-thumb" src={p.thumbnail_url} alt="" width={48} height={48} loading="lazy" /> : <div className="adm-thumb" />}</td>
                <td><Link href={`/admin/products/${p.id}${accessory ? "?type=accessory" : ""}`}>{p.name}</Link></td>
                <td>{p.brand_name}</td>
                <td className="num">{p.price.toLocaleString("vi-VN")} ₫</td>
                <td className="num">{p.total_stock <= 3 ? <span className="adm-pill bad">{p.total_stock}</span> : p.total_stock}</td>
                <td><span className={`adm-pill ${p.is_active ? "ok" : ""}`}>{p.is_active ? "Hiển thị" : "Đã ẩn"}</span></td>
                <td className="actions"><Link className="btn sm" href={`/admin/products/${p.id}${accessory ? "?type=accessory" : ""}`}>Sửa</Link>{" "}<button className="btn sm danger" type="button" onClick={() => remove(p.id)}>Xóa</button></td>
              </tr>)}
            </tbody>
          </table>
          {!data && !error && <div className="adm-empty">Đang tải...</div>}
          {data && !data.items.length && <div className="adm-empty">{accessory ? "Chưa có phụ kiện nào." : "Không có sản phẩm phù hợp."}</div>}
        </div>
        <div className="adm-foot">
          <span>{data ? `${data.total} ${accessory ? "phụ kiện" : "sản phẩm"}` : ""}</span>
          <div className="pager">
            <button type="button" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>‹</button>
            <button type="button" aria-current="page">{page}/{pages}</button>
            <button type="button" disabled={page >= pages} onClick={() => setPage(p => p + 1)}>›</button>
          </div>
        </div>
      </div>
    </div>
  );
}
