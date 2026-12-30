"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { MAX_IMAGES, MIN_IMAGES } from "@/server/imageLimits";
import { toast } from "./Toast";
import { shrinkImage } from "@/lib/shrinkImage";

type Ref = { id: number; name: string; slug?: string; kind?: string };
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

const FLAGS = [["is_active", "Hiển thị"], ["is_featured", "Nổi bật"], ["is_new_arrival", "Mới về"], ["is_best_seller", "Bán chạy"]] as const;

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

const FIELD_LABELS: Record<string, string> = {
  name: "Tên sản phẩm", brand_id: "Thương hiệu", category_id: "Danh mục", price: "Giá bán",
  original_price: "Giá cũ", product_code: "Mã sản phẩm", short_description: "Mô tả ngắn",
};

/** "Dữ liệu không hợp lệ" alone does not say what to fix, so list the fields the server rejected. */
function describeError(body: { message?: string; fields?: Record<string, string> }, status: number) {
  const names = Object.keys(body.fields ?? {}).map((k) => FIELD_LABELS[k] ?? k);
  if (names.length) return `${body.message ?? "Dữ liệu không hợp lệ"}: ${names.join(", ")}`;
  return body.message || `HTTP ${status}`;
}

export default function ProductForm({ productId, type = "shoe" }: { productId?: number; type?: "shoe" | "accessory" }) {
  const router = useRouter();
  const [form, setForm] = useState<Product>(empty);
  const [brands, setBrands] = useState<Ref[]>([]);
  const [categories, setCategories] = useState<Ref[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(false);
  const [sizes, setSizes] = useState<Ref[]>([]);
  const [picked, setPicked] = useState<number[]>([]);
  const [color, setColor] = useState("Mặc định");
  const [stockEach, setStockEach] = useState("1");
  const [files, setFiles] = useState<File[]>([]);
  const previews = useMemo(() => files.map(f => URL.createObjectURL(f)), [files]);
  useEffect(() => () => previews.forEach(u => URL.revokeObjectURL(u)), [previews]);

  function pickFiles(list: FileList | null) {
    if (!list) return;
    const next = [...files, ...Array.from(list).filter(f => /^image\/(jpeg|png|webp)$/.test(f.type))].slice(0, MAX_IMAGES);
    setFiles(next);
  }

  useEffect(() => {
    let active = true;
    Promise.all([
      getJson("/api/admin/brands"), getJson("/api/admin/categories"), productId ? Promise.resolve({ sizes: [] }) : getJson("/api/admin/sizes"),
      productId ? getJson(`/api/admin/products/${productId}`) : Promise.resolve(null),
    ]).then(([b, c, s, detail]) => {
      if (!active) return;
      setBrands(b.brands);
      setCategories(c.categories);
      setSizes(s.sizes.map((x: { id: number; label: string; kind: string }) => ({ id: x.id, name: x.label, kind: x.kind })));
      const accId = (c.categories as Ref[]).find(x => x.slug === "phu-kien")?.id;
      if (!detail && type === "accessory" && accId) setForm(f => ({ ...f, category_id: accId }));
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
  }, [productId, type]);

  const accCategory = categories.find(x => x.slug === "phu-kien");
  const isAccessory = type === "accessory" || (!!accCategory && String(form.category_id) === String(accCategory.id));
  const shoeCategories = categories.filter(x => x.slug !== "phu-kien");
  const sizeOptions = sizes.filter(s => (s.kind === "accessory") === isAccessory);

  const change = <K extends keyof Product>(key: K, value: Product[K]) => { setForm(f => ({ ...f, [key]: value })); };
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (form.original_price !== "" && Number(form.original_price) <= Number(form.price)) {
      const m = "Giá cũ phải lớn hơn giá bán (để trống nếu không giảm giá)."; setError(m); toast.error(m); return;
    }
    if (isAccessory && !form.category_id) {
      // The Phụ Kiện category comes from migration 005; without it the server rejects category_id.
      const m = "Chưa có danh mục Phụ Kiện trong cơ sở dữ liệu."; setError(m); toast.error(m); return;
    }
    setBusy(true); setError("");
    try {
      const res = await fetch(productId ? `/api/admin/products/${productId}` : "/api/admin/products", {
        method: productId ? "PUT" : "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, sale_start: form.sale_start ? new Date(form.sale_start).toISOString() : "", sale_end: form.sale_end ? new Date(form.sale_end).toISOString() : "" }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(describeError(body, res.status));
      if (!productId) {
        const sizeFailed = await createVariants(body.id);
        const failed = await uploadImages(body.id, body.slug);
        if (sizeFailed) toast.error(`${sizeFailed} size chưa tạo được, hãy thêm lại ở tab Biến thể.`);
        router.push(`/admin/products/${body.id}`);
        if (failed) window.alert(`Đã tạo sản phẩm nhưng ${failed} ảnh tải lên thất bại. Hãy thêm lại ở tab Hình ảnh.`);
        return;
      }
      else { toast.success("Đã lưu sản phẩm."); router.refresh(); }
    } catch (e) { const m = e instanceof Error ? e.message : "Không thể lưu sản phẩm"; setError(m); toast.error(m); }
    finally { setBusy(false); }
  }

  async function createVariants(id: number) {
    let failed = 0;
    for (const sizeId of picked.filter(sid => sizeOptions.some(s => s.id === sid))) {
      const res = await fetch(`/api/admin/products/${id}/variants`, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ size_id: sizeId, color: color.trim() || "Mặc định", stock: stockEach || "0" }) });
      if (!res.ok) failed++;
    }
    return failed;
  }

  async function uploadImages(id: number, slug: string) {
    let failed = 0;
    let firstId: number | null = null;
    for (const file of files) {
      const fd = new FormData();
      fd.set("file", await shrinkImage(file));
      fd.set("productId", String(id));
      const res = await fetch("/api/admin/uploads", { method: "POST", body: fd });
      if (!res.ok) { failed++; continue; }
    }
    if (files.length === 0 && form.is_active) {
      toast.info(`Sản phẩm đang ẩn vì chưa có ảnh. Cần tối thiểu ${MIN_IMAGES} ảnh để hiển thị.`);
    }
    if (files.length > failed) {
      const list = await fetch(`/api/admin/products/${id}/images`).then(r => r.json()).catch(() => null);
      firstId = list?.images?.[0]?.id ?? null;
      if (firstId) await fetch(`/api/admin/products/${id}/thumbnail`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ imageId: firstId }) });
      // Show the product on the site as soon as it has enough photos. Every outcome is reported.
      const count: number = list?.images?.length ?? 0;
      if (!form.is_active) {
        toast.info('Sản phẩm đang ở trạng thái ẩn vì ô "Hiển thị" chưa được tích.');
      } else if (count < MIN_IMAGES) {
        toast.info(`Sản phẩm đang ẩn: mới có ${count} ảnh, cần tối thiểu ${MIN_IMAGES} ảnh để hiển thị.`);
      } else {
        const res = await fetch(`/api/admin/products/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, slug, sale_start: "", sale_end: "", is_active: true }) });
        if (res.ok) {
          toast.success("Đã tạo sản phẩm và đăng lên website.");
        } else {
          const body = await res.json().catch(() => ({}));
          toast.error(`Đã tạo sản phẩm nhưng chưa bật hiển thị: ${describeError(body, res.status)}. Hãy bật "Hiển thị" rồi lưu.`);
        }
      }
    }
    return failed;
  }

  if (loading) return <div className="adm-card"><div className="adm-empty">Đang tải thông tin sản phẩm...</div></div>;
  if (error && !brands.length) return <p role="alert" className="notice bad">{error}</p>;
  return (
    <form onSubmit={submit} className="adm-card">
      {!productId && <div className="adm-section"><p className="hint" style={{ margin: 0 }}>Sản phẩm mới ở trạng thái ẩn. Sau khi tải đủ tối thiểu 6 ảnh (tối đa 12), bật "Hiển thị" để đăng lên website.</p></div>}

      <section className="adm-section">
        <h3>Thông tin cơ bản</h3>
        <p className="hint">{isAccessory ? "Tên và thương hiệu. Chọn thương hiệu \"Khác\" nếu không có." : "Tên, thương hiệu và phân loại sản phẩm."}</p>
        <div className="adm-grid">
          <label className="field span-2">Tên sản phẩm *<input required maxLength={200} value={form.name} onChange={e => change("name", e.target.value)} /></label>
          <label className="field">Thương hiệu *<select required value={form.brand_id} onChange={e => change("brand_id", e.target.value)}><option value="">Chọn thương hiệu</option>{brands.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
          {isAccessory
            ? <div className="field">Danh mục<div className="adm-pill info" style={{ alignSelf: "flex-start", padding: "8px 14px" }}>Phụ Kiện (Túi, áo, lót...)</div></div>
            : <label className="field">Loại giày chính *<select required value={form.category_id} onChange={e => change("category_id", e.target.value)}><option value="">Chọn loại giày</option>{shoeCategories.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>}
          {!isAccessory && <div className="field span-2">Loại giày bổ sung
            <div className="adm-checks">{shoeCategories.map(x => (
              <label key={x.id} className="adm-check"><input type="checkbox" checked={form.categories.includes(x.id)} onChange={e => change("categories", e.target.checked ? [...form.categories, x.id] : form.categories.filter(id => id !== x.id))} />{x.name}</label>
            ))}</div>
          </div>}
          <label className="field">Mã sản phẩm<input maxLength={50} value={form.product_code} onChange={e => change("product_code", e.target.value)} /></label>

          {!isAccessory && <><label className="field">Giới tính<select value={form.gender} onChange={e => change("gender", e.target.value)}><option value="unisex">Unisex</option><option value="men">Nam</option><option value="women">Nữ</option><option value="kids">Trẻ em</option></select></label>
          <label className="field">Tình trạng<select value={form.inventory_type} onChange={e => { const used = e.target.value === "used"; change("inventory_type", used ? "used" : "new100"); if (!used) change("condition_code", "NEW"); }}>
            <option value="new100">Mới 100%</option>
            <option value="used">Đã qua sử dụng</option>
          </select></label></>}
        </div>
      </section>

      <section className="adm-section">
        <h3>Giá bán</h3>
        <p className="hint">Giá cũ hiển thị gạch ngang trên website, kèm phần trăm giảm.</p>
        <div className="adm-grid">
          <label className="field">Giá bán (đồng) *<input type="number" min={0} step={1} required value={form.price} onChange={e => change("price", e.target.value)} /></label>
          <label className="field">Giá cũ (để trống nếu không giảm)<input type="number" min={0} step={1} value={form.original_price} onChange={e => change("original_price", e.target.value)} /></label>
        </div>
      </section>


      {!productId && (
        <section className="adm-section">
          <h3>Size còn hàng</h3>
          {sizeOptions.length === 0 && <p className="notice bad">Chưa có size {isAccessory ? "phụ kiện" : "giày"}. Hãy chạy `npm run db:migrate`.</p>}
          <p className="hint">Tích các size đang có. Mỗi size tạo một biến thể với số lượng bên dưới. Có thể chỉnh chi tiết sau ở tab Biến thể.</p>
          <div className="adm-checks">
            {sizeOptions.map(s => (
              <label key={s.id} className="adm-check">
                <input type="checkbox" checked={picked.includes(s.id)} onChange={e => setPicked(e.target.checked ? [...picked, s.id] : picked.filter(id => id !== s.id))} />{s.name}
              </label>
            ))}
          </div>
          {picked.length > 0 && (
            <div className="adm-grid" style={{ marginTop: 16 }}>
              <label className="field">Màu<input maxLength={50} value={color} onChange={e => setColor(e.target.value)} /></label>
              <label className="field">Số lượng mỗi size<input type="number" min={0} step={1} value={stockEach} onChange={e => setStockEach(e.target.value)} /></label>
            </div>
          )}
        </section>
      )}
      {!productId && (
        <section className="adm-section">
          <h3>Hình ảnh</h3>
          <p className="hint">Chọn {MIN_IMAGES} đến {MAX_IMAGES} ảnh (JPEG, PNG hoặc WebP, tối đa 10 MB mỗi ảnh; ảnh điện thoại được tự thu nhỏ). Ảnh đầu tiên là ảnh đại diện. Ảnh được tải lên khi bạn bấm "Tạo sản phẩm".</p>
          <label className="btn" style={{ display: "inline-flex", cursor: "pointer" }}>
            + Chọn ảnh
            <input type="file" accept="image/jpeg,image/png,image/webp" multiple hidden disabled={files.length >= MAX_IMAGES}
              onChange={e => { pickFiles(e.target.files); e.target.value = ""; }} />
          </label>
          <span className="muted" style={{ marginLeft: 12 }}>{files.length}/{MAX_IMAGES} ảnh{files.length > 0 && files.length < MIN_IMAGES ? ` (cần tối thiểu ${MIN_IMAGES} để hiển thị trên website)` : ""}</span>
          {files.length > 0 && (
            <div className="adm-images" style={{ padding: "16px 0 0" }}>
              {files.map((f, i) => (
                <div key={previews[i]} className="adm-img">
                  <div className="pic">
                    <img src={previews[i]} alt={f.name} />
                    {i === 0 && <span className="adm-pill">Ảnh đại diện</span>}
                    <span className="num">{i + 1}</span>
                  </div>
                  <div className="body"><button type="button" className="btn danger sm" onClick={() => setFiles(files.filter((_, k) => k !== i))}>Bỏ ảnh</button></div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      <section className="adm-section">
        <h3>Mô tả</h3>
        <p className="hint">Mô tả chi tiết hỗ trợ Markdown (**đậm**, danh sách, tiêu đề).</p>
        <div className="adm-grid">
          <label className="field span-2">Mô tả ngắn<textarea rows={2} maxLength={255} value={form.short_description} onChange={e => change("short_description", e.target.value)} /></label>
          <div className="field span-2">
            <div className="adm-seg" role="group" aria-label="Chế độ mô tả">
              <button type="button" aria-pressed={!preview} onClick={() => setPreview(false)}>Soạn thảo</button>
              <button type="button" aria-pressed={preview} onClick={() => setPreview(true)}>Xem trước</button>
            </div>
            {preview
              ? <div className="info-box markdown" style={{ margin: 0, minHeight: 180 }}>{form.description ? <ReactMarkdown>{form.description}</ReactMarkdown> : <span className="muted">Chưa có nội dung.</span>}</div>
              : <textarea rows={8} value={form.description} onChange={e => change("description", e.target.value)} aria-label="Mô tả Markdown" />}
          </div>
        </div>
      </section>

      <section className="adm-section">
        <h3>Hiển thị</h3>
        <div className="adm-checks">{FLAGS.map(([key, label]) => (
          <label key={key} className="adm-check"><input type="checkbox" checked={form[key]} onChange={e => change(key, e.target.checked)} />{label}</label>
        ))}</div>
      </section>

      <div className="adm-savebar">
        {error && <span role="alert" className="notice bad">{error}</span>}
       <button className="btn btn-primary" disabled={busy}>{busy ? "Đang lưu..." : productId ? "Lưu thay đổi" : "Tạo sản phẩm"}</button>
      </div>
    </form>
  );
}
