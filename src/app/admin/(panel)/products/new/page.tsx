import Link from "next/link";
import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return <div><Link href="/admin/products">← Sản phẩm</Link><ProductForm /></div>;
}
