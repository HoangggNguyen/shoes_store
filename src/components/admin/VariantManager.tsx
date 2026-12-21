"use client";

import { useState } from "react";
import { toast } from "./Toast";

type Size = { id: number; label: string };
type Variant = { id: number; size_id: number; color: string; price: number | null; stock: number; image_url: string | null };
type Draft = { size_id: string; color: string; price: string; stock: string; image_url: string };

const emptyDraft = (): Draft => ({ size_id: "", color: "", price: "", stock: "0", image_url: "" });

export default function VariantManager({ productId, sizes, initial, onChange }: {
  productId: number; sizes: Size[]; initial: Variant[]; onChange?: (variants: Variant[]) => void;
}) {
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
    onChange?.(result.variants);
  }

  const reset = () => { setEditing(null); setDraft(emptyDraft()); };

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await request(editing === null ? `/api/admin/products/${productId}/variants` : `/api/admin/variants/${editing}`, editing === null ? "POST" : "PUT", draft);
      await refresh();
      reset();
    } catch (e) {
      const m = e instanceof Error ? e.message : "Không thể lưu biến thể"; setError(m); toast.error(m);
    } finally { setBusy(false); }
  }

  async function remove(id: number) {
    if (!window.confirm("Xóa biến thể này?")) return;
    setBusy(true);
    setError("");
    try {
      await request(`/api/admin/variants/${id}`, "DELETE");
      await refresh();
      if (editing === id) reset();
    } catch (e) {
      const m = e instanceof Error ? e.message : "Không thể xóa biến thể"; setError(m); toast.error(m);
    } finally { setBusy(false); }
  }

  const colors = [...new Set(variants.map(v => v.color))];
  const totalStock = variants.reduce((sum, v) => sum + v.stock, 0);
  return (
    <div className="adm-card">
      <div className="adm-section" style={{ paddingBottom: 12 }}>
        <h3>Biến thể (size và màu)</h3>
        <p className="hint" style={{ margin: 0 }}>Mỗi dòng là một cặp size + màu với tồn kho riêng. Để trống "Giá riêng" thì dùng giá của sản phẩm.</p>
      </div>
      {error && <p role="alert" className="notice bad" style={{ margin: "0 20px 12px" }}>{error}</p>}

      <form onSubmit={submit} className="adm-inline-form">
        <label className="field">Size
          <select required value={draft.size_id} onChange={e => setDraft({ ...draft, size_id: e.target.value })}>
            <option value="">Chọn size</option>{sizes.map(s => <option value={s.id} key={s.id}>{s.label}</option>)}
          </select>
        </label>
        <label className="field">Màu
          <input required list="variant-colors" maxLength={50} placeholder="Ví dụ: Đen" value={draft.color} onChange={e => setDraft({ ...draft, color: e.target.value })} />
          <datalist id="variant-colors">{colors.map(c => <option key={c} value={c} />)}</datalist>
        </label>
        <label className="field">Giá riêng (đ)<input type="number" min="0" step="1" placeholder="Giá sản phẩm" value={draft.price} onChange={e => setDraft({ ...draft, price: e.target.value })} /></label>
        <label className="field">Tồn kho<input required type="number" min="0" step="1" value={draft.stock} onChange={e => setDraft({ ...draft, stock: e.target.value })} /></label>
        <div className="row-actions">
          <button disabled={busy} className="btn btn-primary">{editing === null ? "+ Thêm" : "Lưu"}</button>
          {editing !== null && <button className="btn" type="button" onClick={reset}>Hủy</button>}
        </div>
      </form>

      <div className="adm-table-wrap">
        <table>
          <thead><tr><th>Size</th><th>Màu</th><th className="num">Giá riêng</th><th className="num">Tồn kho</th><th className="actions">Thao tác</th></tr></thead>
          <tbody>
            {variants.map(v => (
              <tr key={v.id} style={editing === v.id ? { background: "var(--soft)" } : undefined}>
                <td>{sizes.find(s => s.id === v.size_id)?.label ?? v.size_id}</td>
                <td>{v.color}</td>
                <td className="num">{v.price === null ? <span className="muted">Theo sản phẩm</span> : `${v.price.toLocaleString("vi-VN")} ₫`}</td>
                <td className="num">{v.stock === 0 ? <span className="adm-pill bad">Hết hàng</span> : v.stock <= 3 ? <span className="adm-pill warn">{v.stock}</span> : v.stock}</td>
                <td className="actions">
                  <button className="btn sm" type="button" disabled={busy} onClick={() => { setEditing(v.id); setDraft({ size_id: String(v.size_id), color: v.color, price: v.price === null ? "" : String(v.price), stock: String(v.stock), image_url: v.image_url ?? "" }); }}>Sửa</button>{" "}
                  <button className="btn sm danger" type="button" disabled={busy} onClick={() => remove(v.id)}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!variants.length && <div className="adm-empty">Chưa có biến thể. Thêm size và màu ở trên.</div>}
      </div>
      <div className="adm-foot"><span>{variants.length} biến thể</span><span>Tổng tồn kho: {totalStock}</span></div>
    </div>
  );
}
