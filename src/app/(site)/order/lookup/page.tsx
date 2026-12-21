import OrderLookupForm from "@/components/cart/OrderLookupForm";

export const metadata = { title: "Tra cứu đơn hàng | thaotranBMT" };

export default async function OrderLookupPage({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
  const { code } = await searchParams;
  return (
    <div className="container">
      <h1 className="section-title">Tra cứu đơn hàng</h1>
      <OrderLookupForm initialCode={code ?? ""} />
    </div>
  );
}
