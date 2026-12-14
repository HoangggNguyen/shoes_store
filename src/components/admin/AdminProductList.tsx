"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Product = { id: number; name: string; brand_name: string; price: number; total_stock: number; is_active: number; thumbnail_url: string | null };
type Result = { items: Product[]; total: number; page: number; limit: number };
type Ref = { id: number; name: string };

export default function AdminProductList() {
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

  useEffect(() => {
    const controller = new AbortController();
    setError("");
    const params = new URLSearchParams({ q: search, page: String(page) });
    if (brand) params.set("brand", brand);
    if (category) params.set("category", category);
    params.set("active", active);
    fetch(`/api/admin/products?${params}`, { signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error(`Không thể tải sản phẩm (HTTP ${response.status})`);
        return response.json();
      })
      .then(setData)
      .catch(e => { if (!controller.signal.aborted) setError(e instanceof Error ? e.message : "Không thể tải sản phẩm"); });
    return () => controller.abort();
  }, [search, page, brand, category, active, revision]);

  async function remove(id: number) {
    if (!window.confirm("Xóa sản phẩm này khỏi cửa hàng?")) return;
    try {
      const response = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || `HTTP ${response.status}`);
      setRevision(value => value + 1);
    } catch (e) { setError(e instanceof Error ? e.message : "Không thể xóa sản phẩm"); }
  }

  return (
    <div>
      <h1>Sản phẩm</h1>
      <Link className="btn btn-primary" href="/admin/products/new">Thêm sản phẩm</Link>
      <form onSubmit={e => { e.preventDefault(); setPage(1); setSearch(query); }}>
        <label className="field">Tìm theo tên hoặc mã<input value={query} onChange={e => setQuery(e.target.value)} /></label>
        <button className="btn" type="submit">Tìm kiếm</button>
      </form>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <label className="field">Thương hiệu<select value={brand} onChange={e => { setPage(1); setBrand(e.target.value); }}><option value="">Tất cả</option>{brands.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
        <label className="field">Loại giày<select value={category} onChange={e => { setPage(1); setCategory(e.target.value); }}><option value="">Tất cả</option>{categories.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
        <label className="field">Trạng thái<select value={active} onChange={e => { setPage(1); setActive(e.target.value); }}><option value="all">Tất cả</option><option value="1">Hiển thị</option><option value="0">Đã ẩn</option></select></label>
      </div>
      {error && <p role="alert" className="notice bad">{error}</p>}
      {!data && !error && <p>Đang tải...</p>}
      {data && <>
        <p>{data.total} sản phẩm</p>
        <table>
          <thead><tr><th>Ảnh</th><th>Sản phẩm</th><th>Thương hiệu</th><th>Giá</th><th>Tồn kho</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
          <tbody>{data.items.map(p => <tr key={p.id}>
            <td>{p.thumbnail_url && <img src={p.thumbnail_url} alt="" width={50} height={50} />}</td>
            <td><Link href={`/admin/products/${p.id}`}>{p.name}</Link></td>
            <td>{p.brand_name}</td><td>{p.price.toLocaleString("vi-VN")}</td><td>{p.total_stock}</td><td>{p.is_active ? "Hiển thị" : "Đã ẩn"}</td>
            <td><Link className="btn" href={`/admin/products/${p.id}`}>Sửa</Link>{" "}<button className="btn" type="button" onClick={() => remove(p.id)}>Xóa</button></td>
          </tr>)}</tbody>
        </table>
        <div className="pager">
          <button type="button" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Trước</button>
          <span>Trang {page}</span>
          <button type="button" disabled={page * data.limit >= data.total} onClick={() => setPage(p => p + 1)}>Sau</button>
        </div>
      </>}
    </div>
  );
}
