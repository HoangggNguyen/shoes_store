"use client";

import { useEffect, useState } from "react";

const fields = [
  ["site_name", "Tên cửa hàng"], ["logo_url", "URL logo"], ["hotline", "Hotline"],
  ["email", "Email"], ["address", "Địa chỉ"], ["open_hours", "Giờ mở cửa"],
  ["map_url", "URL bản đồ"], ["facebook_url", "Facebook"], ["instagram_url", "Instagram"],
  ["tiktok_url", "TikTok"], ["zalo_phone", "Số Zalo nhận đơn"], ["footer_text", "Chân trang"], ["shipping_policy", "Chính sách giao hàng"],
  ["return_policy", "Chính sách đổi trả"],
] as const;

export default function SettingsForm() {
  const [values, setValues] = useState<Record<string, string> | null>(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings").then(async res => {
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
      setValues(Object.fromEntries(fields.map(([key]) => [key, data[key] ?? ""])));
    }).catch(e => setError(e instanceof Error ? e.message : "Không thể tải cài đặt"));
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError(""); setSaved(false);
    try {
      const res = await fetch("/api/admin/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
      setSaved(true);
    } catch (e) { setError(e instanceof Error ? e.message : "Không thể lưu cài đặt"); }
    finally { setBusy(false); }
  }
  return <div><h1>Cài đặt</h1>
    {error && <p role="alert" className="notice bad">{error}</p>}
    {saved && <p role="status" className="notice ok">Đã lưu cài đặt.</p>}
    {values && <form onSubmit={save} style={{ display: "grid", gap: 12, maxWidth: 650 }}>
      {fields.map(([key, label]) => <label className="field" key={key}>{label}
        {key.endsWith("policy") ? <textarea value={values[key]} onChange={e => setValues({ ...values, [key]: e.target.value })} /> :
          <input required={key === "site_name"} value={values[key]} onChange={e => setValues({ ...values, [key]: e.target.value })} />}
      </label>)}
      <button className="btn btn-primary" disabled={busy}>Lưu cài đặt</button>
    </form>}
  </div>;
}
