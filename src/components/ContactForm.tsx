"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { cartApi, cartToMessage } from "@/lib/cartClient";

export default function ContactForm({ productSlug, prefillCart }: { productSlug?: string; prefillCart?: boolean }) {
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (prefillCart) cartApi.get().then((c) => { if (c.items.length) setMessage(cartToMessage(c)); }).catch(() => {});
  }, [prefillCart]);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setBusy(true); setErrors({}); setStatus(null);
    try {
      await api.sendContact({ ...fd, productSlug });
      setStatus({ ok: true, msg: "Đã gửi, cửa hàng sẽ liên hệ lại sớm." });
      form.reset();
      setMessage("");
    } catch (err) {
      const e2 = err as Error & { fields?: Record<string, string> };
      setErrors(e2.fields ?? {});
      setStatus({ ok: false, msg: e2.message });
    } finally { setBusy(false); }
  }

  return (
    <form onSubmit={submit} noValidate>
      {productSlug && <div className="notice ok">Sản phẩm quan tâm: {productSlug}</div>}
      <label className="field">Họ tên<input name="name" required />{errors.name && <span className="err">{errors.name}</span>}</label>
      <label className="field">Số điện thoại<input name="phone" />{errors.phone && <span className="err">{errors.phone}</span>}</label>
      <label className="field">Email<input name="email" type="email" />{errors.email && <span className="err">{errors.email}</span>}</label>
      <label className="field">Nội dung<textarea name="message" rows={5} required value={message} onChange={(e) => setMessage(e.target.value)} />{errors.message && <span className="err">{errors.message}</span>}</label>
      {status && <div className={`notice ${status.ok ? "ok" : "bad"}`}>{status.msg}</div>}
      <button className="btn btn-primary" disabled={busy}>{busy ? "Đang gửi..." : "Gửi liên hệ"}</button>
    </form>
  );
}
