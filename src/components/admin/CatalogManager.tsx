"use client";

import { useEffect, useState } from "react";

type Item = { id: number; name: string; slug: string; logo_url?: string | null; description?: string | null; is_active?: number };
type Kind = "brands" | "categories";

export default function CatalogManager() {
  const [kind, setKind] = useState<Kind>("brands");
  const [items, setItems] = useState<Item[]>([]);
  const [editing, setEditing] = useState<Item | null>(null);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function load(type: Kind) {
    const res = await fetch(`/api/admin/${type}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
    setItems(data[type]);
  }
  useEffect(() => {
    setItems([]); setEditing(null); setName(""); setSlug(""); setError("");
    load(kind).catch(e => setError(e instanceof Error ? e.message : "Không thể tải dữ liệu"));
  }, [kind]);

  async function save(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const body = kind === "brands" ? {
        name, slug, logo_url: editing?.logo_url ?? "", description: editing?.description ?? "",
        is_active: editing ? !!editing.is_active : true,
      } : { name, slug };
      const res = await fetch(`/api/admin/${kind}${editing ? `/${editing.id}` : ""}`, {
        method: editing ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.message || `HTTP ${res.status}`);
      setName(""); setSlug(""); setEditing(null);
      await load(kind);
    } catch (e) { setError(e instanceof Error ? e.message : "Không thể lưu"); }
    finally { setBusy(false); }
  }

  async function remove(item: Item) {
    if (!window.confirm(`Xóa ${item.name}?`)) return;
    setBusy(true); setError("");
    try {
      const res = await fetch(`/api/admin/${kind}/${item.id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
      await load(kind);
    } catch (e) { setError(e instanceof Error ? e.message : "Không thể xóa"); }
    finally { setBusy(false); }
  }

  return <div>
    <h1>Thương hiệu &amp; Loại giày</h1>
    <div className="chips"><button type="button" className="chip" aria-pressed={kind === "brands"} onClick={() => setKind("brands")}>Thương hiệu</button><button type="button" className="chip" aria-pressed={kind === "categories"} onClick={() => setKind("categories")}>Loại giày</button></div>
    {error && <p role="alert" className="notice bad">{error}</p>}
    <form onSubmit={save} style={{ display: "grid", gap: 12, maxWidth: 450 }}>
      <label className="field">Tên<input required maxLength={100} value={name} onChange={e => setName(e.target.value)} /></label>
      <label className="field">Đường dẫn<input value={slug} onChange={e => setSlug(e.target.value)} placeholder="Để trống để tạo tự động" /></label>
      <div><button className="btn btn-primary" disabled={busy}>{editing ? "Lưu" : "Thêm"}</button>{" "}{editing && <button className="btn" type="button" onClick={() => { setEditing(null); setName(""); setSlug(""); }}>Hủy sửa</button>}</div>
    </form>
    <table><thead><tr><th>Tên</th><th>Đường dẫn</th><th>Thao tác</th></tr></thead><tbody>
      {items.map(item => <tr key={item.id}><td>{item.name}</td><td>{item.slug}</td><td>
        <button className="btn" type="button" disabled={busy} onClick={() => { setEditing(item); setName(item.name); setSlug(item.slug); }}>Sửa</button>{" "}
        <button className="btn" type="button" disabled={busy} onClick={() => remove(item)}>Xóa</button>
      </td></tr>)}
    </tbody></table>
  </div>;
}
