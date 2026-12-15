import type { Pool, PoolConnection, RowDataPacket } from "mysql2/promise";
import { effectivePriceSql } from "./pricing";

export type Queryable = Pool | PoolConnection;

export interface PricedVariant {
  id: number;
  productId: number;
  slug: string;
  name: string;
  imageUrl: string;
  color: string;
  size: string;
  stock: number;
  /** Effective unit price right now (product sale + campaigns). The only price source for cart and orders. */
  price: number;
  purchasable: boolean;
}

/** Loads variants with their effective price. With lock=true rows are locked (call inside a transaction). */
export async function loadVariants(db: Queryable, ids: number[], opts: { lock?: boolean } = {}): Promise<Map<number, PricedVariant>> {
  const out = new Map<number, PricedVariant>();
  if (!ids.length) return out;
  const [rows] = await db.query<RowDataPacket[]>(
    `SELECT v.id, v.product_id, v.color, v.stock, v.image_url, p.name, p.slug, p.thumbnail_url,
            (p.is_active = 1 AND p.deleted_at IS NULL) AS purchasable, s.label AS size_label,
            ${effectivePriceSql("COALESCE(v.price, p.price)")} AS price
     FROM product_variants v JOIN products p ON p.id = v.product_id JOIN sizes s ON s.id = v.size_id
     WHERE v.id IN (?) ORDER BY v.id ${opts.lock ? "FOR UPDATE OF v" : ""}`,
    [ids],
  );
  for (const r of rows) {
    out.set(r.id, {
      id: r.id,
      productId: r.product_id,
      slug: r.slug,
      name: r.name,
      imageUrl: r.image_url || r.thumbnail_url || `/api/placeholder?text=${encodeURIComponent(r.name)}`,
      color: r.color,
      size: r.size_label,
      stock: Number(r.stock),
      price: Number(r.price),
      purchasable: !!r.purchasable,
    });
  }
  return out;
}
