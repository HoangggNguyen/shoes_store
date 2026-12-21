import { Suspense } from "react";
import ProductsView from "@/components/products/ProductsView";

export const metadata = { title: "Tất cả kho giày | thaotranBMT" };

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="container"><div className="state">Đang tải...</div></div>}>
      <ProductsView />
    </Suspense>
  );
}
