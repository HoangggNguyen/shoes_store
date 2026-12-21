import Link from "next/link";
import ZaloButton from "@/components/cart/ZaloButton";
import { catalogService } from "@/server/catalogService";

export const dynamic = "force-dynamic";
export const metadata = { title: "Đặt hàng thành công | thaotranBMT" };

export default async function OrderSuccessPage({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
  const { code } = await searchParams;
  const valid = code && /^SS-\d{8}-\d{4,}$/.test(code);
  const settings = valid ? await catalogService.siteSettings() : null;
  return (
    <div className="container">
      <h1 className="section-title">Đặt hàng thành công</h1>
      {valid ? (
        <>
          <div className="info-box">
            <p>Mã đơn hàng của bạn:</p>
            <p className="price-lg">{code}</p>
            <p>Shop sẽ gọi điện xác nhận sớm. Bạn chưa phải thanh toán online. Hãy lưu mã đơn và số điện thoại để tra cứu.</p>
            <div className="buy">
              <Link className="btn btn-primary" href={`/order/lookup?code=${code}`}>Tra cứu đơn hàng</Link>
              <Link className="btn" href="/products?inventory=all">Tiếp tục mua sắm</Link>
            </div>
          </div>
          <ZaloButton code={code} zaloPhone={settings?.zaloPhone ?? ""} />
        </>
      ) : <div className="state">Không có thông tin đơn hàng. <Link href="/order/lookup"><u>Tra cứu đơn</u></Link></div>}
    </div>
  );
}
