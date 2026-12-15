"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";

type Ref = { id: number; name: string };
type Product = {
  name: string; slug: string; brand_id: number | string; category_id: number | string;
  product_code: string; short_description: string; description: string; gender: string;
  price: number | string; original_price: number | string; condition_code: string; inventory_type: string;
  sale_price: number | string; sale_start: string; sale_end: string;
  is_authenticated: boolean; total_auth_score: number | string; verified_date: string;
  is_active: boolean; is_featured: boolean; is_new_arrival: boolean; is_best_seller: boolean;
  categories: number[];
};

const empty: Product = {
  name: "", slug: "", brand_id: "", category_id: "", product_code: "", short_description: "", description: "",
  gender: "unisex", price: "", original_price: "", condition_code: "NEW", inventory_type: "new100",
  sale_price: "", sale_start: "", sale_end: "",
  is_authenticated: true, total_auth_score: 0, verified_date: "", is_active: true,
  is_featured: false, is_new_arrival: false, is_best_seller: false, categories: [],
};

function localDate(value: string | null) {
  if (!value) return "";
  const date = new Date(value);
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

async function getJson(url: string) {
  const res = await fetch(url);
  const body = await res.json();
  if (!res.ok) throw new Error(body.message || `HTTP ${res.status}`);
  return body;
}

export default function ProductForm({ productId }: { productId?: number }) {
  const router = useRouter();
  const [form, setForm] = useState<Product>(empty);
  const [brands, setBrands] = useState<Ref[]>([]);
  const [categories, setCategories] = useState<Ref[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([
      getJson("/api/admin/brands"), getJson("/api/admin/categories"),
      productId ? getJson(`/api/admin/products/${productId}`) : Promise.resolve(null),
    ]).then(([b, c, detail]) => {
      if (!active) return;
      setBrands(b.brands);
      setCategories(c.categories);
      if (detail) {
        const p = detail.product;
        setForm({
          name: p.name, slug: p.slug, brand_id: p.brand_id, category_id: p.category_id,
          product_code: p.product_code ?? "", short_description: p.short_description ?? "",
          description: p.description ?? "", gender: p.gender, price: p.price,
          original_price: p.original_price ?? "", condition_code: p.condition_code,
          sale_price: p.sale_price ?? "", sale_start: localDate(p.sale_start), sale_end: localDate(p.sale_end),
          inventory_type: p.inventory_type, is_authenticated: !!p.is_authenticated,
          total_auth_score: p.total_auth_score, verified_date: p.verified_date ?? "",
          is_active: !!p.is_active, is_featured: !!p.is_featured,
          is_new_arrival: !!p.is_new_arrival, is_best_seller: !!p.is_best_seller,
          categories: detail.categories.map((row: { category_id: number }) => row.category_id),
        });
      }
    }).catch(e => { if (active) setError(e instanceof Error ? e.message : "Không thể tải dữ liệu"); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [productId]);

  const change = <K extends keyof Product>(key: K, value: Product[K]) => setForm(f => ({ ...f, [key]: value }));
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true); setError(""); setSuccess("");
    try {
      const res = await fetch(productId ? `/api/admin/products/${productId}` : "/api/admin/products", {
        method: productId ? "PUT" : "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, sale_start: form.sale_start ? new Date(form.sale_start).toISOString() : "", sale_end: form.sale_end ? new Date(form.sale_end).toISOString() : "" }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.message || `HTTP ${res.status}`);
      if (!productId) router.push(`/admin/products/${body.id}`);
      else { setSuccess("Đã lưu sản phẩm."); router.refresh(); }
    } catch (e) { setError(e instanceof Error ? e.message : "Không thể lưu sản phẩm"); }
    finally { setBusy(false); }
  }

  if (loading) return <p>Đang tải thông tin sản phẩm...</p>;
  if (error && !brands.length) return <p role="alert" className="notice bad">{error}</p>;
  return <form onSubmit={submit} style={{ display: "grid", gap: 12, maxWidth: 700, marginBottom: 32 }}>
    <h2>{productId ? "Thông tin sản phẩm" : "Thêm sản phẩm"}</h2>
    {!productId && <p className="muted">Sản phẩm mới ở trạng thái ẩn. Sau khi tải đủ tối thiểu 6 ảnh (tối đa 12), bật "Hiển thị" để đăng lên website.</p>}
    {error && <p role="alert" className="notice bad">{error}</p>}
    {success && <p role="status" className="notice ok">{success}</p>}
    <label className="field">Tên sản phẩm<input required maxLength={200} value={form.name} onChange={e => change("name", e.target.value)} /></label>
    <label className="field">Đường dẫn (để trống để tạo tự động)<input maxLength={200} value={form.slug} onChange={e => change("slug", e.target.value)} /></label>
    <label className="field">Thương hiệu<select required value={form.brand_id} onChange={e => change("brand_id", e.target.value)}><option value="">Chọn thương hiệu</option>{brands.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
    <label className="field">Loại giày chính<select required value={form.category_id} onChange={e => change("category_id", e.target.value)}><option value="">Chọn loại giày</option>{categories.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
    <fieldset><legend>Loại giày bổ sung</legend>{categories.map(x => <label key={x.id} style={{ display: "inline-block", marginRight: 12 }}><input type="checkbox" checked={form.categories.includes(x.id)} onChange={e => change("categories", e.target.checked ? [...form.categories, x.id] : form.categories.filter(id => id !== x.id))} /> {x.name}</label>)}</fieldset>
    <label className="field">Mã sản phẩm<input maxLength={50} value={form.product_code} onChange={e => change("product_code", e.target.value)} /></label>
    <label className="field">Giá bán<input type="number" min={0} step={1} required value={form.price} onChange={e => change("price", e.target.value)} /></label>
    <label className="field">Giá gốc<input type="number" min={0} step={1} value={form.original_price} onChange={e => change("original_price", e.target.value)} /></label>
    <label className="field">Giá khuyến mãi<input type="number" min={0} step={1} value={form.sale_price} onChange={e => change("sale_price", e.target.value)} /></label>
    <label className="field">Bắt đầu khuyến mãi<input type="datetime-local" value={form.sale_start} onChange={e => change("sale_start", e.target.value)} /></label>
    <label className="field">Kết thúc khuyến mãi<input type="datetime-local" value={form.sale_end} onChange={e => change("sale_end", e.target.value)} /></label>
    <label className="field">Giới tính<select value={form.gender} onChange={e => change("gender", e.target.value)}><option value="unisex">Unisex</option><option value="men">Nam</option><option value="women">Nữ</option><option value="kids">Trẻ em</option></select></label>
    <label className="field">Tình trạng<select value={form.condition_code} onChange={e => change("condition_code", e.target.value)}>{["NEW", "S", "A", "B", "C"].map(x => <option key={x} value={x}>{x}</option>)}</select></label>
    <label className="field">Kho<select value={form.inventory_type} onChange={e => change("inventory_type", e.target.value)}><option value="new100">Mới 100%</option><option value="used">Đã qua sử dụng</option></select></label>
    <label className="field">Điểm kiểm định<input type="number" min={0} max={100} step={1} value={form.total_auth_score} onChange={e => change("total_auth_score", e.target.value)} /></label>
    <label className="field">Ngày kiểm định<input type="date" value={form.verified_date} onChange={e => change("verified_date", e.target.value)} /></label>
    <label className="field">Mô tả ngắn<textarea maxLength={255} value={form.short_description} onChange={e => change("short_description", e.target.value)} /></label>
    <label className="field">Mô tả Markdown<textarea rows={8} value={form.description} onChange={e => change("description", e.target.value)} /></label>
    <button className="btn" type="button" onClick={() => setPreview(!preview)}>{preview ? "Ẩn xem trước" : "Xem trước mô tả"}</button>
    {preview && <div className="info-box markdown"><ReactMarkdown>{form.description}</ReactMarkdown></div>}
    {([["is_active", "Hiển thị"], ["is_featured", "Nổi bật"], ["is_new_arrival", "Mới về"], ["is_best_seller", "Bán chạy"], ["is_authenticated", "Đã kiểm định"]] as const).map(([key, label]) =>
      <label key={key}><input type="checkbox" checked={form[key]} onChange={e => change(key, e.target.checked)} /> {label}</label>)}
    <button className="btn btn-primary" disabled={busy}>{busy ? "Đang lưu..." : "Lưu sản phẩm"}</button>
  </form>;
}
