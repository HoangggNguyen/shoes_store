"use client";

import { useState } from "react";
import { MAX_IMAGES, MIN_IMAGES } from "@/server/imageLimits";

type Image = { id: number; url: string; color: string | null; label: string | null };

export default function ImageManager({ productId, initial, initialThumbnail }: {
  productId: number; initial: Image[]; initialThumbnail: string | null;
}) {
  const [images, setImages] = useState(initial);
  const [thumbnail, setThumbnail] = useState(initialThumbnail);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [dragged, setDragged] = useState<number | null>(null);

  async function request(url: string, method: string, body?: object | FormData) {
    const form = body instanceof FormData;
    const response = await fetch(url, {
      method,
      headers: body && !form ? { "Content-Type": "application/json" } : undefined,
      body: body ? form ? body : JSON.stringify(body) : undefined,
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || `HTTP ${response.status}`);
    return result;
  }

  async function refresh() {
    const result = await request(`/api/admin/products/${productId}/images`, "GET");
    setImages(result.images);
  }

  async function perform(action: () => Promise<void>) {
    setBusy(true);
    setError("");
    try { await action(); } catch (e) { setError(e instanceof Error ? e.message : "Thao tác thất bại"); }
    finally { setBusy(false); }
  }

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    await perform(async () => {
      for (const file of Array.from(files).slice(0, Math.max(0, MAX_IMAGES - images.length))) {
        const form = new FormData();
        form.set("file", file);
        form.set("productId", String(productId));
        await request("/api/admin/uploads", "POST", form);
        await refresh();
      }
    });
  }

  async function reorder(source: number, target: number) {
    if (source === target) return;
    const next = [...images];
    const from = next.findIndex(image => image.id === source);
    const to = next.findIndex(image => image.id === target);
    if (from < 0 || to < 0) return;
    next.splice(to, 0, next.splice(from, 1)[0]);
    await perform(async () => {
      await request(`/api/admin/products/${productId}/images/reorder`, "PUT", { ids: next.map(image => image.id) });
      await refresh();
    });
  }

  return <section>
    <h2>Ảnh sản phẩm ({images.length}/{MAX_IMAGES})</h2>
    {images.length < MIN_IMAGES && <p className="notice bad" role="status">Cần tối thiểu {MIN_IMAGES} ảnh để sản phẩm được hiển thị trên website (còn thiếu {MIN_IMAGES - images.length}).</p>}
    <p>Kéo ảnh để đổi thứ tự. Có thể dùng nút di chuyển thay thế.</p>
    {error && <p className="notice bad" role="alert">{error}</p>}
    <label className="field">Tải ảnh JPEG, PNG hoặc WebP (tối đa 5 MB mỗi ảnh)
      <input type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={busy || images.length >= MAX_IMAGES}
        onChange={event => { void upload(event.target.files); event.target.value = ""; }} />
    </label>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 16 }}>
      {images.map((image, index) => <div key={image.id} draggable={!busy}
        onDragStart={() => setDragged(image.id)} onDragEnd={() => setDragged(null)}
        onDragOver={event => event.preventDefault()} onDrop={event => { event.preventDefault(); if (dragged !== null) void reorder(dragged, image.id); setDragged(null); }}
        style={{ border: "1px solid var(--border)", padding: 12, width: 200 }}>
        <img src={image.url} alt={image.label || "Ảnh sản phẩm"} style={{ width: "100%", aspectRatio: "1", objectFit: "cover" }} />
        <label className="field">Màu
          <input defaultValue={image.color ?? ""} key={`${image.id}-${image.color}`} maxLength={50} disabled={busy}
            onBlur={event => { const color = event.target.value.trim() || null; if (color !== image.color) void perform(async () => { await request(`/api/admin/images/${image.id}`, "PATCH", { color }); await refresh(); }); }} />
        </label>
        <button type="button" className="btn" disabled={busy || thumbnail === image.url} onClick={() => void perform(async () => {
          await request(`/api/admin/products/${productId}/thumbnail`, "PUT", { imageId: image.id }); setThumbnail(image.url);
        })}>{thumbnail === image.url ? "Ảnh đại diện" : "Chọn đại diện"}</button>
        <div>
          <button type="button" className="btn" aria-label="Di chuyển ảnh lên" disabled={busy || index === 0} onClick={() => void reorder(image.id, images[index - 1].id)}>←</button>
          <button type="button" className="btn" aria-label="Di chuyển ảnh xuống" disabled={busy || index === images.length - 1} onClick={() => void reorder(image.id, images[index + 1].id)}>→</button>
          <button type="button" className="btn" disabled={busy} onClick={() => {
            if (!window.confirm("Xóa ảnh này?")) return;
            void perform(async () => { await request(`/api/admin/images/${image.id}`, "DELETE"); if (thumbnail === image.url) setThumbnail(null); await refresh(); });
          }}>Xóa</button>
        </div>
      </div>)}
    </div>
  </section>;
}
