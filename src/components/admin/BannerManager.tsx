"use client";

import { useEffect, useState } from "react";
import { toast } from "./Toast";
import { shrinkImage } from "@/lib/shrinkImage";

type Banner = { id: number; title: string; image_url: string; link_url: string | null; sort_order: number; is_active: number; start_at: string | null; end_at: string | null };
type Draft = { title: string; image_url: string; link_url: string; sort_order: string; is_active: boolean; start_at: string; end_at: string };
const empty = (): Draft => ({ title: "", image_url: "", link_url: "", sort_order: "0", is_active: true, start_at: "", end_at: "" });
function localDate(value: string | null) {
  if (!value) return "";
  const date = new Date(value);
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

export default function BannerManager() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [draft, setDraft] = useState<Draft>(empty);
  const [editing, setEditing] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function request(url: string, method = "GET", body?: object | FormData) {
    const form = body instanceof FormData;
    const res = await fetch(url, { method, headers: body && !form ? { "Content-Type": "application/json" } : undefined,
      body: body ? form ? body : JSON.stringify(body) : undefined });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
    return data;
  }
  async function load() { const data = await request("/api/admin/banners"); setBanners(data.banners); }
  useEffect(() => { load().catch(e => setError(e instanceof Error ? e.message : "Không thể tải banner")); }, []);
  async function action(fn: () => Promise<void>, successMessage?: string) {
    setBusy(true); setError("");
    try { await fn(); if (successMessage) toast.success(successMessage); }
    catch (e) { const msg = e instanceof Error ? e.message : "Thao tác thất bại"; setError(msg); toast.error(msg); }
    finally { setBusy(false); }
  }
  async function save(e: React.FormEvent) {
    e.preventDefault();
    await action(async () => {
      await request(`/api/admin/banners${editing ? `/${editing}` : ""}`, editing ? "PUT" : "POST", {
        ...draft, start_at: draft.start_at ? new Date(draft.start_at).toISOString() : "",
        end_at: draft.end_at ? new Date(draft.end_at).toISOString() : "",
      });
      setDraft(empty()); setEditing(null); await load();
    }, "Đã lưu banner.");
  }
  return <div><h1>Banner</h1>
   <form onSubmit={save} style={{ display: "grid", gap: 12, maxWidth: 650 }}>
      <label className="field">Tiêu đề<input required value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })} /></label>
      <label className="field">URL ảnh<input required value={draft.image_url} onChange={e => setDraft({ ...draft, image_url: e.target.value })} /></label>
      <label className="field">Tải ảnh<input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={e => {
        const file = e.target.files?.[0]; e.target.value = "";
        if (file) void action(async () => { const data = new FormData(); data.set("file", await shrinkImage(file)); const result = await request("/api/admin/uploads", "POST", data); setDraft(d => ({ ...d, image_url: result.url })); });
      }} /></label>
      <label className="field">Liên kết<input value={draft.link_url} onChange={e => setDraft({ ...draft, link_url: e.target.value })} /></label>
      <label className="field">Thứ tự<input type="number" min={0} step={1} value={draft.sort_order} onChange={e => setDraft({ ...draft, sort_order: e.target.value })} /></label>
      <label className="field">Bắt đầu<input type="datetime-local" value={draft.start_at} onChange={e => setDraft({ ...draft, start_at: e.target.value })} /></label>
      <label className="field">Kết thúc<input type="datetime-local" value={draft.end_at} onChange={e => setDraft({ ...draft, end_at: e.target.value })} /></label>
      <label><input type="checkbox" checked={draft.is_active} onChange={e => setDraft({ ...draft, is_active: e.target.checked })} /> Hiển thị</label>
      <div><button className="btn btn-primary" disabled={busy}>{editing ? "Lưu" : "Thêm banner"}</button>{" "}
        {editing && <button className="btn" type="button" onClick={() => { setEditing(null); setDraft(empty()); }}>Hủy sửa</button>}</div>
    </form>
    <table><thead><tr><th>Ảnh</th><th>Tiêu đề</th><th>Thứ tự</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody>
      {banners.map(b => <tr key={b.id}><td><img src={b.image_url} alt="" width={100} /></td><td>{b.title}</td><td>{b.sort_order}</td><td>{b.is_active ? "Bật" : "Tắt"}</td><td>
        <button className="btn" type="button" disabled={busy} onClick={() => { setEditing(b.id); setDraft({ title: b.title, image_url: b.image_url, link_url: b.link_url ?? "", sort_order: String(b.sort_order), is_active: !!b.is_active, start_at: localDate(b.start_at), end_at: localDate(b.end_at) }); }}>Sửa</button>{" "}
        <button className="btn" type="button" disabled={busy} onClick={() => { if (window.confirm("Xóa banner này?")) void action(async () => { await request(`/api/admin/banners/${b.id}`, "DELETE"); await load(); }, "Đã xóa banner."); }}>Xóa</button>
      </td></tr>)}
    </tbody></table>
  </div>;
}
