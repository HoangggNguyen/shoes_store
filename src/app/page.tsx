import Link from "next/link";
import FeaturedSection from "@/components/FeaturedSection";
import { catalogService } from "@/server/catalogService";

export const dynamic = "force-dynamic";

const TRUST = [
  ["Kiểm định 9 tiêu chí", "Mỗi đôi giày được kiểm tra kỹ trước khi đăng bán."],
  ["Vận chuyển", "Nội thành 2h, toàn quốc 2-4 ngày, đồng kiểm khi nhận."],
  ["Đổi trả 3 ngày", "Đổi trả miễn phí nếu có lỗi hoặc không đúng cam kết."],
  ["Xác nhận đơn", "Nhân viên liên hệ xác nhận trước khi giao hàng."],
];

export default async function HomePage() {
  const home = await catalogService.home();
  const hero = home.banners[0];
  return (
    <div className="container">
      <section className="hero">
        <div>
          <span className="eyebrow">Kho giày pass</span>
          <h1>Giày chính hãng<br />đã kiểm tra</h1>
          <p style={{ color: "var(--muted)" }}>Ảnh thực tế, tình trạng rõ ràng, giá minh bạch.</p>
          <div className="actions">
            <Link href="/products?inventory=all" className="btn btn-primary">Xem kho giày</Link>
            <Link href="/contact" className="btn">Liên hệ tư vấn</Link>
          </div>
        </div>
        {hero && <img src={hero.imageUrl} alt={hero.title} />}
      </section>

      <section className="trust">
        {TRUST.map(([t, d]) => (
          <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>
        ))}
      </section>

      <h2 className="section-title">Thương hiệu tuyển chọn</h2>
      <div className="brand-grid">
        {home.brands.map((b) => <Link key={b.id} href={`/products?brand=${b.slug}`}>{b.name}</Link>)}
      </div>

      <FeaturedSection initial={home.featured} />
    </div>
  );
}
