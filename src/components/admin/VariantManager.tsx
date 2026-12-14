"use client";

import { useState } from "react";

type Size = { id: number; label: string };
type Variant = { id: number; size_id: number; color: string; price: number | null; stock: number; image_url: string | null };
type Draft = { size_id: string; color: string; price: string; stock: string; image_url: string };

const emptyDraft = (): Draft => ({ size_id: "", color: "", price: "", stock: "0", image_url: "" });

export default function VariantManager({ productId, sizes, initial }: { productId: number; sizes: Size[]; initial: Variant[] }) {
  const [variants, setVariants] = useState(initial);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [editing, setEditing] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function request(url: string, method: string, body?: object) {
    const res = await fetch(url, { method, headers: body ? { "Content-Type": "application/json" } : undefined, body: body ? JSON.stringify(body) : undefined });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message || `HTTP ${res.status}`);
    return result;
  }

  async function refresh() {
    const result = await request(`/api/admin/products/${productId}/variants`, "GET");
    setVariants(result.variants);
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await request(editing === null ? `/api/admin/products/${productId}/variants` : `/api/admin/variants/${editing}`, editing === null ? "POST" : "PUT", draft);
      await refresh();
      setEditing(null);
      setDraft(emptyDraft());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Không thể lưu biến thể");
    } finally { setBusy(false); }
  }

  async function remove(id: number) {
    if (!window.confirm("Xóa biến thể này?")) return;
    setBusy(true);
    setError("");
    try {
      await request(`/api/admin/variants/${id}`, "DELETE");
      await refresh();
      if (editing === id) { setEditing(null); setDraft(emptyDraft()); }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Không thể xóa biến thể");
    } finally { setBusy(false); }
  }

  return (
    <section>
      <h2>Biến thể</h2>
      {error && <p role="alert" className="notice bad">{error}</p>}
      <table>
        <thead><tr><th>Size</th><th>Màu</th><th>Giá riêng</th><th>Tồn kho</th><th>Thao tác</th></tr></thead>
        <tbody>
          {variants.map(v => (
            <tr key={v.id}>
              <td>{sizes.find(s => s.id === v.size_id)?.label ?? v.size_id}</td><td>{v.color}</td>
              <td>{v.price === null ? "Giá sản phẩm" : v.price.toLocaleString("vi-VN")}</td><td>{v.stock}</td>
              <td>
                <button className="btn" type="button" disabled={busy} onClick={() => { setEditing(v.id); setDraft({ size_id: String(v.size_id), color: v.color, price: v.price === null ? "" : String(v.price), stock: String(v.stock), image_url: v.image_url ?? "" }); }}>Sửa</button>{" "}
                <button className="btn" type="button" disabled={busy} onClick={() => remove(v.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!variants.length && <p>Chưa có biến thể.</p>}
      <form onSubmit={submit} style={{ display: "grid", gap: 12, maxWidth: 480, marginTop: 20 }}>
        <h3>{editing === null ? "Thêm biến thể" : "Sửa biến thể"}</h3>
        <label className="field">Size<select required value={draft.size_id} onChange={e => setDraft({ ...draft, size_id: e.target.value })}><option value="">Chọn size</option>{sizes.map(s => <option value={s.id} key={s.id}>{s.label}</option>)}</select></label>
        <label className="field">Màu<input required maxLength={50} value={draft.color} onChange={e => setDraft({ ...draft, color: e.target.value })} /></label>
        <label className="field">Giá riêng (để trống dùng giá sản phẩm)<input type="number" min="0" step="1" value={draft.price} onChange={e => setDraft({ ...draft, price: e.target.value })} /></label>
        <label className="field">Tồn kho<input required type="number" min="0" step="1" value={draft.stock} onChange={e => setDraft({ ...draft, stock: e.target.value })} /></label>
        <label className="field">Đường dẫn ảnh<input maxLength={500} value={draft.image_url} onChange={e => setDraft({ ...draft, image_url: e.target.value })} /></label>
        <div><button disabled={busy} className="btn btn-primary">{editing === null ? "Thêm" : "Lưu"}</button>{" "}
          {editing !== null && <button className="btn" type="button" onClick={() => { setEditing(null); setDraft(emptyDraft()); }}>Hủy sửa</button>}</div>
      </form>
    </section>
  );
}
