import Link from "next/link";
import type { SiteSettings } from "@/lib/types";

export default function Footer({ s }: { s: SiteSettings | null }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>{s?.siteName ?? "thaotranBMT"}</h4>
            <p style={{ color: "var(--muted)" }}>Xem ảnh thực tế, tình trạng, size, giá và thông tin kiểm định trên từng sản phẩm. Liên hệ cửa hàng khi cần tư vấn.</p>
          </div>
          <div>
            <h4>Khám phá</h4>
            <ul>
              <li><Link href="/products?inventory=all">Tất cả giày</Link></li>
              <li><Link href="/products?condition=NEW">Giày mới 100%</Link></li>
              <li><Link href="/products?condition=used">Giày đã qua sử dụng</Link></li>
            </ul>
          </div>
          <div>
            <h4>Hỗ trợ</h4>
            <ul>
              <li><Link href="/contact">Liên hệ</Link></li>
              <li>{s?.shippingPolicy}</li>
              <li>{s?.returnPolicy}</li>
            </ul>
          </div>
          <div>
            <h4>Liên hệ</h4>
            <ul>
              {s?.email && <li><a href={`mailto:${s.email}`}>{s.email}</a></li>}
              {s?.hotline && <li><a href={`tel:${s.hotline}`}>{s.hotline}</a></li>}
              {s?.address && <li>{s.address}</li>}
              {s?.openHours && <li>{s.openHours}</li>}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">{s?.footerText}</div>
      </div>
      <Link href="/contact" className="fab" aria-label="Liên hệ hỗ trợ">💬</Link>
    </footer>
  );
}
