import CheckoutForm from "@/components/cart/CheckoutForm";

export const metadata = { title: "Đặt hàng | thaotranBMT" };

export default function CheckoutPage() {
  return (
    <div className="container">
      <h1 className="section-title">Đặt hàng</h1>
      <CheckoutForm />
    </div>
  );
}
