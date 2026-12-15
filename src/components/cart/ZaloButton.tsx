"use client";

import { useEffect, useState } from "react";
import { buildZaloMessage, zaloLink, type OrderSummary } from "@/lib/zaloMessage";

export default function ZaloButton({ code, zaloPhone }: { code: string; zaloPhone: string }) {
  const [message, setMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const link = zaloLink(zaloPhone);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(`order:${code}`);
      if (raw) setMessage(buildZaloMessage(JSON.parse(raw) as OrderSummary));
    } catch {}
  }, [code]);

  if (!link || !message) return null;

  async function open() {
    try { await navigator.clipboard.writeText(message!); setCopied(true); } catch { setCopied(false); }
    window.open(link!, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="info-box">
      <h2>Gửi đơn cho shop qua Zalo (tùy chọn)</h2>
      <p>Nhấn nút, nội dung đơn được sao chép sẵn. Hãy dán vào khung chat Zalo và bấm gửi. Nếu bạn không gửi, shop vẫn nhận được đơn của bạn.</p>
      <button type="button" className="btn btn-primary" onClick={open}>Mở Zalo của shop</button>
      {copied && <p className="notice ok" role="status">Đã sao chép nội dung đơn. Hãy dán vào Zalo.</p>}
      <textarea readOnly rows={7} value={message} style={{ width: "100%", marginTop: 12 }} aria-label="Nội dung đơn hàng" />
    </div>
  );
}
