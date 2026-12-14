"use client";

import { useEffect, useState } from "react";

type TargetType = "product" | "brand" | "category";
type Ref = { id: number; name: string };
type Target = { target_type: TargetType; target_id: number };
type Campaign = { id: number; name: string; discount_type: "percent" | "amount"; discount_value: number; start_at: string; end_at: string; is_active: number; targets: Target[] };
type Draft = { name: string; discount_type: "percent" | "amount"; discount_value: string; start_at: string; end_at: string; is_active: boolean; targets: Target[] };
const empty = (): Draft => ({ name: "", discount_type: "percent", discount_value: "", start_at: "", end_at: "", is_active: true, targets: [] });
const localDate = (value: string) => { const date = new Date(value); return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16); };

async function request(url: string, method = "GET", body?: object) {
  const res = await fetch(url, { method, headers: body ? { "Content-Type": "application/json" } : undefined, body: body ? JSON.stringify(body) : undefined });
  const result = await res.json();
  if (!res.ok) throw new Error(result.message || `HTTP ${res.status}`);
  return result;
}

export default function CampaignManager() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [refs, setRefs] = useState<Record<TargetType, Ref[]>>({ product: [], brand: [], category: [] });
  const [draft, setDraft] = useState<Draft>(empty);
  const [type, setType] = useState<TargetType>("product");
  const [selected, setSelected] = useState("");
  const [editing, setEditing] = useState<number | null>(null);
  const [preview, setPreview] = useState<{ id: number; name: string; current_price: number; campaign_price: number }[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function load() { const data = await request("/api/admin/campaigns"); setCampaigns(data.campaigns); }
  useEffect(() => {
    async function init() {
      const [brands, categories] = await Promise.all([request("/api/admin/brands"), request("/api/admin/categories"), load()]);
      const products: Ref[] = [];
      let page = 1, total = 0;
      do { const result = await request(`/api/admin/products?limit=100&page=${page++}`); products.push(...result.items); total = result.total; } while (products.length < total);
      setRefs({ brand: brands.brands, category: categories.categories, product: products });
    }
    init().catch(e => setError(e instanceof Error ? e.message : "Không thể tải dữ liệu"));
  }, []);
  function payload() {
    return { ...draft, start_at: new Date(draft.start_at).toISOString(), end_at: new Date(draft.end_at).toISOString() };
  }
  async function perform(fn: () => Promise<void>) {
    setBusy(true); setError("");
    try { await fn(); } catch (e) { setError(e instanceof Error ? e.message : "Thao tác thất bại"); } finally { setBusy(false); }
  }
  function reset() { setDraft(empty()); setEditing(null); setPreview(null); }
  return <div><h1>Chiến dịch sale</h1>
    {error && <p className="notice bad" role="alert">{error}</p>}
    <form style={{ display: "grid", gap: 12, maxWidth: 700 }} onSubmit={e => { e.preventDefault(); void perform(async () => {
      await request(`/api/admin/campaigns${editing ? `/${editing}` : ""}`, editing ? "PUT" : "POST", payload()); reset(); await load();
    }); }}>
      <label className="field">Tên chiến dịch<input required maxLength={255} value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} /></label>
      <label className="field">Loại giảm<select value={draft.discount_type} onChange={e => setDraft({ ...draft, discount_type: e.target.value as Draft["discount_type"] })}><option value="percent">Phần trăm</option><option value="amount">Số tiền</option></select></label>
      <label className="field">Mức giảm<input required type="number" min={0} step={draft.discount_type === "percent" ? "0.01" : "1"} max={draft.discount_type === "percent" ? 100 : 99999999} value={draft.discount_value} onChange={e => setDraft({ ...draft, discount_value: e.target.value })} /></label>
      <label className="field">Bắt đầu<input required type="datetime-local" value={draft.start_at} onChange={e => setDraft({ ...draft, start_at: e.target.value })} /></label>
      <label className="field">Kết thúc<input required type="datetime-local" value={draft.end_at} onChange={e => setDraft({ ...draft, end_at: e.target.value })} /></label>
      <label><input type="checkbox" checked={draft.is_active} onChange={e => setDraft({ ...draft, is_active: e.target.checked })} /> Bật chiến dịch</label>
      <fieldset><legend>Đối tượng áp dụng</legend>
        <select aria-label="Loại đối tượng" value={type} onChange={e => { setType(e.target.value as TargetType); setSelected(""); }}><option value="product">Sản phẩm</option><option value="brand">Thương hiệu</option><option value="category">Loại giày</option></select>{" "}
        <select aria-label="Chọn đối tượng" value={selected} onChange={e => setSelected(e.target.value)}><option value="">Chọn đối tượng</option>{refs[type].map(ref => <option key={ref.id} value={ref.id}>{ref.name} (#{ref.id})</option>)}</select>{" "}
        <button type="button" className="btn" onClick={() => { const id = Number(selected); if (id && !draft.targets.some(t => t.target_type === type && t.target_id === id)) setDraft({ ...draft, targets: [...draft.targets, { target_type: type, target_id: id }] }); }}>Thêm</button>
        <ul>{draft.targets.map(t => <li key={`${t.target_type}-${t.target_id}`}>{t.target_type}: {refs[t.target_type].find(r => r.id === t.target_id)?.name ?? "Không tìm thấy"} (#{t.target_id}){" "}
          <button type="button" onClick={() => setDraft({ ...draft, targets: draft.targets.filter(x => x.target_type !== t.target_type || x.target_id !== t.target_id) })}>Bỏ</button></li>)}</ul>
      </fieldset>
      <div><button type="button" className="btn" disabled={busy} onClick={() => void perform(async () => { const result = await request("/api/admin/campaigns/preview", "POST", { ...payload(), campaign_id: editing ?? undefined }); setPreview(result.items); })}>Xem trước</button>{" "}
        <button className="btn btn-primary" disabled={busy}> {editing ? "Lưu" : "Tạo chiến dịch"}</button>{" "}
        {editing && <button className="btn" type="button" onClick={reset}>Hủy sửa</button>}</div>
    </form>
    {preview && <section><h2>Xem trước ({preview.length} sản phẩm)</h2><p>Giả sử chiến dịch đang hoạt động, so với các khuyến mãi khác tại thời điểm hiện tại.</p><ul>{preview.map(p => <li key={p.id}>{p.name}: {p.current_price.toLocaleString("vi-VN")} → {p.campaign_price.toLocaleString("vi-VN")} đ</li>)}</ul></section>}
    <table><thead><tr><th>Tên</th><th>Mức giảm</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody>{campaigns.map(c => <tr key={c.id}><td>{c.name}</td><td>{c.discount_value} {c.discount_type === "percent" ? "%" : "đ"}</td><td>{c.is_active ? "Bật" : "Tắt"}</td><td>
      <button className="btn" type="button" disabled={busy} onClick={() => void perform(async () => { const detail: Campaign = await request(`/api/admin/campaigns/${c.id}`); setDraft({ name: detail.name, discount_type: detail.discount_type, discount_value: String(detail.discount_value), start_at: localDate(detail.start_at), end_at: localDate(detail.end_at), is_active: !!detail.is_active, targets: detail.targets }); setEditing(detail.id); setPreview(null); })}>Sửa</button>{" "}
      <button className="btn" type="button" disabled={busy} onClick={() => { if (window.confirm("Xóa chiến dịch này?")) void perform(async () => { await request(`/api/admin/campaigns/${c.id}`, "DELETE"); await load(); }); }}>Xóa</button>
    </td></tr>)}</tbody></table>
  </div>;
}
