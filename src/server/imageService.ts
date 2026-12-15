import type { RowDataPacket } from "mysql2/promise";
import { getPool } from "./db";
import { ApiError } from "./http";
import { canAddImage, canPublish, canRemoveImage, MAX_IMAGES, MIN_IMAGES } from "./imageLimits";

export async function countImages(productId: number): Promise<number> {
  const [rows] = await getPool().query<RowDataPacket[]>("SELECT COUNT(*) AS n FROM product_images WHERE product_id = ?", [productId]);
  return Number(rows[0].n);
}

/** Cheap pre-check before doing expensive image processing. */
export async function assertCanAddImage(productId: number) {
  if (!canAddImage(await countImages(productId))) throw new ApiError(409, `Mỗi sản phẩm tối đa ${MAX_IMAGES} ảnh`);
}

/** Inserts an image while holding a lock on the product row, so concurrent uploads cannot exceed the cap. */
export async function insertImageLimited(data: { product_id: number; url: string; color?: string | null; label?: string | null }): Promise<number> {
  const conn = await getPool().getConnection();
  try {
    await conn.beginTransaction();
    await conn.query("SELECT id FROM products WHERE id = ? FOR UPDATE", [data.product_id]);
    const [rows] = await conn.query<RowDataPacket[]>("SELECT COUNT(*) AS n FROM product_images WHERE product_id = ?", [data.product_id]);
    if (!canAddImage(Number(rows[0].n))) throw new ApiError(409, `Mỗi sản phẩm tối đa ${MAX_IMAGES} ảnh`);
    const [res] = await conn.execute<any>(
      "INSERT INTO product_images (product_id, color, url, label, sort_order) VALUES (?, ?, ?, ?, ?)",
      [data.product_id, data.color || null, data.url, data.label || null, Number(rows[0].n)],
    );
    await conn.commit();
    return res.insertId;
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally { conn.release(); }
}

export async function assertCanRemoveImage(productId: number) {
  const [rows] = await getPool().query<RowDataPacket[]>("SELECT is_active FROM products WHERE id = ?", [productId]);
  const active = !!rows[0]?.is_active;
  if (!canRemoveImage(await countImages(productId), active))
    throw new ApiError(409, `Sản phẩm đang hiển thị phải có tối thiểu ${MIN_IMAGES} ảnh. Hãy ẩn sản phẩm trước khi xóa ảnh.`);
}

export async function assertCanPublish(productId: number) {
  const n = await countImages(productId);
  if (!canPublish(n)) throw new ApiError(409, `Cần tối thiểu ${MIN_IMAGES} ảnh để hiển thị sản phẩm (hiện có ${n}).`);
}
