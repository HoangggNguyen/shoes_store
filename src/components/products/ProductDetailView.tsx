"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { formatVnd } from "@/lib/api";
import { cartApi } from "@/lib/cartClient";
import type { ProductDetail } from "@/lib/types";

export default function ProductDetailView({ p }: { p: ProductDetail }) {
  const router = useRouter();
  const colors = useMemo(() => [...new Set(p.variants.map((v) => v.color))], [p.variants]);
  const [color, setColor] = useState(colors[0] ?? "");
  const [sizeLabel, setSizeLabel] = useState("");
  const [qty, setQty] = useState(1);
  const [idx, setIdx] = useState(0);
  const [more, setMore] = useState(false);

  const gallery = useMemo(() => {
    const g = p.colorGalleries.find((c) => c.color === color)?.images ?? [];
    const list = [...g, ...p.images];
    return list.length ? list : [p.thumbnailUrl];
  }, [p, color]);

  const variant = p.variants.find((v) => v.color === color && v.size.label === sizeLabel);
  const sizes = p.variants.filter((v) => v.color === color);
  const soldOut = p.totalStock === 0;
  const price = variant?.price ?? p.price;
  const regularPrice = variant?.regularPrice ?? p.regularPrice;
  const max = Math.max(1, variant?.stock ?? 1);
  const contact = `/contact?product=${p.slug}`;
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function addToCart(buyNow: boolean) {
    if (!colors.length || !variant) { setMsg({ ok: false, text: "Vui lòng chọn màu và size." }); return; }
    setBusy(true); setMsg(null);
    try {
      await cartApi.add(variant.id, qty);
      if (buyNow) { router.push("/checkout"); return; }
      setMsg({ ok: true, text: "Đã thêm vào giỏ hàng." });
    } catch (e) {
      setMsg({ ok: false, text: (e as Error).message });
    } finally { setBusy(false); }
  }

  return (
    <div className="container">
      <div className="crumbs">
        <Link href="/">Trang chủ</Link> / {p.isAccessory ? <Link href="/products?category=phu-kien">Phụ kiện</Link> : <Link href="/products?inventory=all">Kho giày</Link>} / {p.name}
      </div>
      <div className="detail">
        <div className="gallery">
          <div className="main">
            <img src={gallery[idx] ?? gallery[0]} alt={p.name} />
            {gallery.length > 1 && (
              <>
                <button type="button" className="nav-btn prev" aria-label="Ảnh trước" onClick={() => setIdx((idx - 1 + gallery.length) % gallery.length)}>‹</button>
                <button type="button" className="nav-btn next" aria-label="Ảnh sau" onClick={() => setIdx((idx + 1) % gallery.length)}>›</button>
              </>
            )}
          </div>
          <div className="thumbs">
            {gallery.map((src, i) => (
              <button key={src + i} type="button" aria-current={i === idx} onClick={() => setIdx(i)}><img src={src} alt="" /></button>
            ))}
          </div>
        </div>

        <div>
          <span className="eyebrow">{p.brand.name}</span>
          <h1>{p.name}</h1>
          <div className="price-lg">{formatVnd(price)}{regularPrice > price ? <><s>{formatVnd(regularPrice)}</s> <span>-{Math.round((1 - price / regularPrice) * 100)}%</span></> :
            p.originalPrice && p.originalPrice > price && <><s>{formatVnd(p.originalPrice)}</s> <span>-{Math.round((1 - price / p.originalPrice) * 100)}%</span></>}</div>

          {!p.isAccessory && <div className="info-box">
            <h2>Thông tin kiểm định</h2>
            <dl>
              <dt>Tình trạng</dt><dd>{p.conditionLabel}</dd>
              {p.productCode && <><dt>Mã sản phẩm</dt><dd>{p.productCode}</dd></>}
              {p.authId && <><dt>Mã kiểm định</dt><dd>{p.authId}</dd></>}
              <dt>Đã kiểm định</dt><dd>{p.isAuthenticated
                ? <span role="img" aria-label="Đã kiểm định" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 22, height: 22, borderRadius: 4, background: "#16a34a", color: "#fff", fontWeight: 700, fontSize: 15, lineHeight: 1 }}>✓</span>
                : <span className="muted">Chưa kiểm định</span>}</dd>
              {p.verifiedDate && <><dt>Ngày kiểm định</dt><dd>{p.verifiedDate}</dd></>}
              {p.category && <><dt>Loại giày</dt><dd>{p.category.name}</dd></>}
            </dl>
          </div>}

          {colors.length > 0 && (
            <>
              <strong>Màu sắc</strong>
              <div className="opts">
                {colors.map((c) => (
                  <button key={c} type="button" className="opt" aria-pressed={c === color}
                    onClick={() => { setColor(c); setSizeLabel(""); setIdx(0); }}>{c}</button>
                ))}
              </div>
            </>
          )}

          <strong>Size</strong>
          <div className="opts">
            {sizes.map((v) => (
              <button key={v.id} type="button" className="opt" disabled={v.stock <= 0} aria-pressed={v.size.label === sizeLabel}
                onClick={() => { setSizeLabel(v.size.label); setQty(1); }}>{v.size.label}</button>
            ))}
          </div>

          {soldOut ? <div className="notice bad">Sản phẩm đã hết hàng.</div> : (
            <>
              <div className="qty">
                <button type="button" aria-label="Giảm" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                <span>{qty}</span>
                <button type="button" aria-label="Tăng" onClick={() => setQty((q) => Math.min(max, q + 1))}>+</button>
              </div>
              {variant && <span style={{ marginLeft: 12, color: "var(--muted)", fontSize: 13 }}>Còn {variant.stock}</span>}
              <div className="buy">
                <button type="button" className="btn btn-primary" disabled={busy} onClick={() => addToCart(true)}>MUA NGAY</button>
                <button type="button" className="btn" disabled={busy} onClick={() => addToCart(false)}>Thêm vào giỏ</button>
                <Link className="btn" href={contact}>Liên hệ shop</Link>
              </div>
              {msg && <div className={`notice ${msg.ok ? "ok" : "bad"}`} role="status" style={{ marginTop: 12 }}>
                {msg.text}{msg.ok && <> <Link href="/cart"><u>Xem giỏ hàng</u></Link></>}
              </div>}
            </>
          )}
        </div>
      </div>

      {p.description && (
        <section>
          <h2 className="section-title">Mô tả sản phẩm</h2>
          <div className={`markdown${more ? "" : " clamp"}`}><ReactMarkdown>{p.description}</ReactMarkdown></div>
          <button type="button" className="btn" style={{ marginTop: 12 }} onClick={() => setMore((m) => !m)}>{more ? "Thu gọn" : "Xem thêm"}</button>
        </section>
      )}
    </div>
  );
}
