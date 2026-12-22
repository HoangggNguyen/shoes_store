"use client";

import { useEffect, useRef, useState } from "react";
import { MAX_IMAGES, MIN_IMAGES } from "@/server/imageLimits";
import { toast } from "./Toast";
import { shrinkImage } from "@/lib/shrinkImage";

type Image = { id: number; url: string; color: string | null; label: string | null };

export default function ImageManager({ productId, initial, initialThumbnail, colors = [], onCountChange }: {
  productId: number; initial: Image[]; initialThumbnail: string | null; colors?: string[]; onCountChange?: (count: number) => void;
}) {
  const [images, setImages] = useState(initial);
  const [thumbnail, setThumbnail] = useState(initialThumbnail);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [dragged, setDragged] = useState<number | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => { onCountChange?.(images.length); }, [images.length, onCountChange]);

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

  async function perform(action: () => Promise<void>, successMessage?: string) {
    setBusy(true);
    setError("");
    try { await action(); if (successMessage) toast.success(successMessage); }
    catch (e) { const m = e instanceof Error ? e.message : "Thao tác thất bại"; setError(m); toast.error(m); }
    finally { setBusy(false); }
  }

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    await perform(async () => {
      for (const file of Array.from(files).slice(0, Math.max(0, MAX_IMAGES - images.length))) {
        const form = new FormData();
        form.set("file", await shrinkImage(file));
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

  const full = images.length >= MAX_IMAGES;
  return (
    <div className="adm-card">
      <div className="adm-upload">
        <div>
          <strong>{images.length}/{MAX_IMAGES} ảnh</strong>
          <div className="hint">JPEG, PNG hoặc WebP, tối đa 10 MB mỗi ảnh. Ảnh điện thoại được tự thu nhỏ trước khi tải lên. Kéo thả để đổi thứ tự.</div>
        </div>
        <input ref={fileInput} type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={busy || full}
          onChange={event => { void upload(event.target.files); event.target.value = ""; }} />
        <button type="button" className="btn btn-primary" disabled={busy || full} onClick={() => fileInput.current?.click()}>
          {busy ? "Đang xử lý..." : full ? "Đã đủ ảnh" : "+ Tải ảnh lên"}
        </button>
      </div>
      {images.length < MIN_IMAGES && <p className="notice bad" role="status" style={{ margin: "16px 20px 0" }}>Cần tối thiểu {MIN_IMAGES} ảnh để sản phẩm được hiển thị trên website (còn thiếu {MIN_IMAGES - images.length}).</p>}
      {error && <p className="notice bad" role="alert" style={{ margin: "16px 20px 0" }}>{error}</p>}

      {images.length === 0 && <div className="adm-empty">Chưa có ảnh nào. Bấm "Tải ảnh lên" để thêm.</div>}
      <div className="adm-images">
        {images.map((image, index) => {
          const isThumb = thumbnail === image.url;
          const options = image.color && !colors.includes(image.color) ? [...colors, image.color] : colors;
          return (
            <div key={image.id} className={`adm-img${dragged === image.id ? " dragging" : ""}`} draggable={!busy}
              onDragStart={() => setDragged(image.id)} onDragEnd={() => setDragged(null)}
              onDragOver={event => event.preventDefault()}
              onDrop={event => { event.preventDefault(); if (dragged !== null) void reorder(dragged, image.id); setDragged(null); }}>
              <div className="pic">
                <img src={image.url} alt={image.label || `Ảnh ${index + 1}`} loading="lazy" />
                {isThumb && <span className="adm-pill">Ảnh đại diện</span>}
                <span className="num">{index + 1}</span>
              </div>
              <div className="body">
                <select aria-label="Gán ảnh theo màu" value={image.color ?? ""} disabled={busy}
                  onChange={event => { const color = event.target.value || null; void perform(async () => { await request(`/api/admin/images/${image.id}`, "PATCH", { color }); await refresh(); }); }}>
                  <option value="">Chung (mọi màu)</option>
                  {options.map(c => <option key={c} value={c}>Màu: {c}</option>)}
                </select>
                <div className="tools">
                  <button type="button" className="btn" aria-label="Di chuyển ảnh lên trước" title="Lên trước" disabled={busy || index === 0} onClick={() => void reorder(image.id, images[index - 1].id)}>←</button>
                  <button type="button" className="btn" aria-label="Di chuyển ảnh ra sau" title="Ra sau" disabled={busy || index === images.length - 1} onClick={() => void reorder(image.id, images[index + 1].id)}>→</button>
                  <button type="button" className="btn" title="Đặt làm ảnh đại diện" disabled={busy || isThumb} onClick={() => void perform(async () => {
                    await request(`/api/admin/products/${productId}/thumbnail`, "PUT", { imageId: image.id }); setThumbnail(image.url);
                  })}>★</button>
                  <button type="button" className="btn danger" title="Xóa ảnh" disabled={busy} onClick={() => {
                    if (!window.confirm("Xóa ảnh này?")) return;
                    void perform(async () => { await request(`/api/admin/images/${image.id}`, "DELETE"); if (isThumb) setThumbnail(null); await refresh(); }, "Đã xóa ảnh.");
                  }}>Xóa</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
