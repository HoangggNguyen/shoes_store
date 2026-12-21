"use client";

import { useCallback, useEffect, useState } from "react";

type User = { id: number; email: string; name: string; is_active: number; last_login_at: string | null; created_at: string };

export default function UserManager() {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ email: "", name: "", password: "" });

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/users");
      const d = await res.json();
      if (!res.ok) throw new Error(d.message || `HTTP ${res.status}`);
      setUsers(d.items);
    } catch (e) { setError((e as Error).message); }
  }, []);
  useEffect(() => { void load(); }, [load]);

  async function call(url: string, method: string, body: object, okMessage?: string) {
    setBusy(true); setError("");
    try {
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const d = await res.json();
      if (!res.ok) throw new Error(Object.values(d.fields ?? {})[0] as string ?? d.message ?? `HTTP ${res.status}`);
      await load();
      return true;
    } catch (e) { setError((e as Error).message); return false; } finally { setBusy(false); }
  }

  async function create(e: React.FormEvent) {
    e.preventDefault();
    if (await call("/api/admin/users", "POST", form, "Đã tạo tài khoản.")) setForm({ email: "", name: "", password: "" });
  }

  function resetPassword(u: User) {
    const password = window.prompt(`Mật khẩu mới cho ${u.email} (tối thiểu 8 ký tự):`);
    if (password) void call(`/api/admin/users/${u.id}`, "PATCH", { password }, "Đã đặt lại mật khẩu.");
  }

  return (
    <div>
      <h1>Tài khoản admin</h1>
     <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead><tr style={{ textAlign: "left" }}><th>Email</th><th>Tên</th><th>Trạng thái</th><th>Đăng nhập gần nhất</th><th>Thao tác</th></tr></thead>
        <tbody>{users.map((u) => (
          <tr key={u.id} style={{ borderTop: "1px solid var(--border)" }}>
            <td>{u.email}</td><td>{u.name}</td><td>{u.is_active ? "Hoạt động" : "Đã khóa"}</td>
            <td>{u.last_login_at ? new Date(u.last_login_at).toLocaleString("vi-VN") : "Chưa đăng nhập"}</td>
            <td>
              <button type="button" className="btn" disabled={busy} onClick={() => call(`/api/admin/users/${u.id}`, "PATCH", { is_active: !u.is_active }, u.is_active ? "Đã khóa tài khoản." : "Đã mở khóa tài khoản.")}>{u.is_active ? "Khóa" : "Mở khóa"}</button>{" "}
              <button type="button" className="btn" disabled={busy} onClick={() => resetPassword(u)}>Đặt lại mật khẩu</button>
            </td>
          </tr>
        ))}</tbody>
      </table>
      <h2>Thêm tài khoản</h2>
      <form onSubmit={create} style={{ display: "grid", gap: 12, maxWidth: 420 }}>
        <label className="field">Email<input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
        <label className="field">Tên<input required maxLength={100} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
        <label className="field">Mật khẩu (tối thiểu 8 ký tự)<input type="password" required minLength={8} autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
        <button className="btn btn-primary" disabled={busy}>Tạo tài khoản</button>
      </form>
    </div>
  );
}
