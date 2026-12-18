import Link from "next/link";
import { notFound } from "next/navigation";
import type { RowDataPacket } from "mysql2";
import ProductEditor from "@/components/admin/ProductEditor";
import { getPool } from "@/server/db";
import { adminImageRepository, adminProductRepository, adminVariantRepository } from "@/server/repositories";

export const dynamic = "force-dynamic";

export default async function AdminProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id)) notFound();
  const productId = Number(id);
  const product = await adminProductRepository.findById(productId);
  if (!product || product.deleted_at) notFound();
  const [variants, [sizes], images] = await Promise.all([
    adminVariantRepository.list(productId),
    getPool().query<RowDataPacket[]>("SELECT id, label FROM sizes ORDER BY sort_order"),
    adminImageRepository.list(productId),
  ]);
  return (
    <div>
      <Link href="/admin/products" className="adm-back">← Danh sách sản phẩm</Link>
      <div className="adm-head">
        <h1>{product.name}</h1>
        <span className={`adm-pill ${product.is_active ? "ok" : ""}`}>{product.is_active ? "Đang hiển thị" : "Đang ẩn"}</span>
      </div>
      <ProductEditor
        productId={productId}
        thumbnail={product.thumbnail_url}
        sizes={sizes.map(s => ({ id: s.id, label: s.label }))}
        variants={variants.map(v => ({ id: v.id, size_id: v.size_id, color: v.color, price: v.price, stock: v.stock, image_url: v.image_url }))}
        images={images.map(i => ({ id: i.id, url: i.url, color: i.color, label: i.label }))}
      />
    </div>
  );
}
