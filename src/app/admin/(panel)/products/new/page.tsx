import Link from "next/link";
import ProductForm from "@/components/admin/ProductForm";

export default async function NewProductPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const accessory = type === "accessory";
  return (
    <div>
      <Link href={accessory ? "/admin/products?type=accessory" : "/admin/products"} className="adm-back">← {accessory ? "Danh sách phụ kiện" : "Danh sách giày"}</Link>
      <div className="adm-head"><h1>{accessory ? "Thêm phụ kiện" : "Thêm giày"}</h1></div>
      <ProductForm type={accessory ? "accessory" : "shoe"} />
    </div>
  );
}
