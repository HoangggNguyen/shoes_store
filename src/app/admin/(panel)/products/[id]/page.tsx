import Link from "next/link";
import { notFound } from "next/navigation";
import type { RowDataPacket } from "mysql2";
import VariantManager from "@/components/admin/VariantManager";
import ImageManager from "@/components/admin/ImageManager";
import ProductForm from "@/components/admin/ProductForm";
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
      <Link href="/admin/products">← Sản phẩm</Link>
      <h1>{product.name}</h1>
      <ProductForm productId={productId} />
      <ImageManager productId={productId} initialThumbnail={product.thumbnail_url} initial={images.map(image => ({
        id: image.id, url: image.url, color: image.color, label: image.label,
      }))} />
      <VariantManager productId={productId} sizes={sizes.map(s => ({ id: s.id, label: s.label }))} initial={variants.map(v => ({
        id: v.id, size_id: v.size_id, color: v.color, price: v.price, stock: v.stock, image_url: v.image_url,
      }))} />
    </div>
  );
}
