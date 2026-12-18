import Link from "next/link";
import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <div>
      <Link href="/admin/products" className="adm-back">← Danh sách sản phẩm</Link>
      <div className="adm-head"><h1>Thêm sản phẩm</h1></div>
      <ProductForm />
    </div>
  );
}
