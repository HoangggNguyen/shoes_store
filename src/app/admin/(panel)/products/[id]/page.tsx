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
  const [variants, [sizes], images, [cat]] = await Promise.all([
    adminVariantRepository.list(productId),
    getPool().query<RowDataPacket[]>("SELECT id, label, kind, is_active FROM sizes ORDER BY sort_order, id"),
    adminImageRepository.list(productId),
    getPool().query<RowDataPacket[]>("SELECT slug FROM categories WHERE id = ?", [product.category_id]),
  ]);
  const accessory = cat[0]?.slug === "phu-kien";
  // Offer active sizes of the right kind, plus any size this product already uses (e.g. an old 36.5).
  const used = new Set(variants.map(v => v.size_id));
  const sizeOptions = sizes.filter(s => used.has(s.id) || (!!s.is_active && (s.kind === "accessory") === accessory));
  const back = accessory ? "/admin/products?type=accessory" : "/admin/products";
  return (
    <div>
      <Link href={back} className="adm-back">← {accessory ? "Danh sách phụ kiện" : "Danh sách giày"}</Link>
      <div className="adm-head">
        <h1>{product.name}</h1>
        <span className={`adm-pill ${product.is_active ? "ok" : ""}`}>{product.is_active ? "Đang hiển thị" : "Đang ẩn"}</span>
      </div>
      <ProductEditor
        productId={productId}
        type={accessory ? "accessory" : "shoe"}
        thumbnail={product.thumbnail_url}
        sizes={sizeOptions.map(s => ({ id: s.id, label: s.label }))}
        variants={variants.map(v => ({ id: v.id, size_id: v.size_id, color: v.color, price: v.price, stock: v.stock, image_url: v.image_url }))}
        images={images.map(i => ({ id: i.id, url: i.url, color: i.color, label: i.label }))}
      />
    </div>
  );
}
