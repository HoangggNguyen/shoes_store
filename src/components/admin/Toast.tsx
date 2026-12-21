"use client";

import { useEffect, useState } from "react";

type Kind = "success" | "error" | "info";
type Item = { id: number; kind: Kind; text: string };

const EVENT = "admin:toast";
const DURATION: Record<Kind, number> = { success: 3500, info: 3500, error: 6000 };

function emit(kind: Kind, text: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<{ kind: Kind; text: string }>(EVENT, { detail: { kind, text } }));
}

/** Call from any client component: toast.success("Đã lưu"). Needs <ToastHost /> mounted once. */
export const toast = {
  success: (text: string) => emit("success", text),
  error: (text: string) => emit("error", text),
  info: (text: string) => emit("info", text),
};

const ICON: Record<Kind, string> = { success: "✓", error: "!", info: "i" };

export default function ToastHost() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    let next = 1;
    const onToast = (e: Event) => {
      const { kind, text } = (e as CustomEvent<{ kind: Kind; text: string }>).detail;
      const id = next++;
      // Keep at most 4 on screen; drop the oldest.
      setItems((list) => [...list.slice(-3), { id, kind, text }]);
      setTimeout(() => setItems((list) => list.filter((t) => t.id !== id)), DURATION[kind]);
    };
    window.addEventListener(EVENT, onToast);
    return () => window.removeEventListener(EVENT, onToast);
  }, []);

  return (
    <div className="toast-host" aria-live="polite" aria-atomic="false">
      {items.map((t) => (
        <div key={t.id} className={`toast ${t.kind}`} role={t.kind === "error" ? "alert" : "status"}>
          <span className="toast-icon" aria-hidden="true">{ICON[t.kind]}</span>
          <span className="toast-text">{t.text}</span>
          <button type="button" className="toast-close" aria-label="Đóng thông báo" onClick={() => setItems((list) => list.filter((x) => x.id !== t.id))}>×</button>
        </div>
      ))}
    </div>
  );
}
