import ContactForm from "@/components/ContactForm";
import { catalogService } from "@/server/catalogService";

export const dynamic = "force-dynamic";
export const metadata = { title: "Liên hệ | thaotranBMT" };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ product?: string; cart?: string }> }) {
  const { product, cart } = await searchParams;
  const s = await catalogService.siteSettings();
  return (
    <div className="container">
      <h1 className="section-title">Liên hệ</h1>
      <div className="contact-grid">
        <div className="info-box">
          <h2>{s?.siteName}</h2>
          <dl>
            <dt>Hotline</dt><dd>{s?.hotline}</dd>
            <dt>Email</dt><dd>{s?.email}</dd>
            <dt>Địa chỉ</dt><dd>{s?.address}</dd>
            <dt>Giờ mở cửa</dt><dd>{s?.openHours}</dd>
          </dl>
        </div>
        <ContactForm productSlug={product} prefillCart={cart === "1"} />
      </div>
    </div>
  );
}
