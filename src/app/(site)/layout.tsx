import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { catalogService } from "@/server/catalogService";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await catalogService.siteSettings().catch(() => null);
  return (
    <>
      <Header siteName={settings?.siteName ?? "ShoesStore"} />
      <main>{children}</main>
      <Footer s={settings} />
    </>
  );
}
