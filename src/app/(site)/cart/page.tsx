import CartView from "@/components/cart/CartView";

export const metadata = { title: "Giỏ hàng | thaotranBMT" };

export default function CartPage() {
  return (
    <div className="container">
      <h1 className="section-title">Giỏ hàng</h1>
      <CartView />
    </div>
  );
}
