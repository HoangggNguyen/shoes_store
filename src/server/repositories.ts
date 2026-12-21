import type { RowDataPacket, PoolConnection } from "mysql2/promise";
import { getPool } from "./db";
import type { BuiltQuery } from "./query";
import type { Row } from "./mappers";
import { effectivePriceSql } from "./pricing";

const SUMMARY_SELECT = `
  SELECT p.*, b.name AS brand_name, b.slug AS brand_slug, b.logo_url AS brand_logo,
         COALESCE((SELECT SUM(v.stock) FROM product_variants v WHERE v.product_id = p.id), 0) AS total_stock,
         EXISTS (SELECT 1 FROM categories c_acc WHERE c_acc.id = p.category_id AND c_acc.slug = 'phu-kien') AS is_accessory,
         ${effectivePriceSql("p.price")} AS effective_price
  FROM products p JOIN brands b ON b.id = p.brand_id`;

async function query<T extends Row = Row>(sql: string, args: unknown[] = []): Promise<T[]> {
  const [rows] = await getPool().query<RowDataPacket[]>(sql, args);
  return rows as T[];
}

export const productRepository = {
  async list(q: BuiltQuery, limit: number, offset: number) {
    const rows = await query(`${SUMMARY_SELECT} WHERE ${q.where} ORDER BY ${q.orderBy} LIMIT ? OFFSET ?`, [...q.args, limit, offset]);
    const [{ total }] = await query(`SELECT COUNT(*) AS total FROM products p JOIN brands b ON b.id = p.brand_id WHERE ${q.where}`, q.args);
    return { rows, total: Number(total) };
  },

  async featured(limit: number) {
    return query(`${SUMMARY_SELECT} WHERE p.is_active = 1 AND p.deleted_at IS NULL ORDER BY p.is_featured DESC, p.created_at DESC LIMIT ?`, [limit]);
  },

  async related(productId: number, brandId: number, categoryId: number, limit: number) {
    return query(
      `${SUMMARY_SELECT} WHERE p.is_active = 1 AND p.deleted_at IS NULL AND p.id <> ? AND (p.brand_id = ? OR p.category_id = ?)
       ORDER BY (p.category_id = ?) DESC, p.created_at DESC LIMIT ?`,
      [productId, brandId, categoryId, categoryId, limit],
    );
  },

  async findBySlug(slug: string) {
    const rows = await query(`${SUMMARY_SELECT} WHERE p.slug = ? AND p.is_active = 1 AND p.deleted_at IS NULL`, [slug]);
    return rows[0] as Row | undefined;
  },

  async availableSizes(productIds: number[]) {
    if (!productIds.length) return new Map<number, string[]>();
    const rows = await query(
      `SELECT DISTINCT v.product_id, s.label, s.sort_order FROM product_variants v JOIN sizes s ON s.id = v.size_id
       WHERE v.product_id IN (?) AND v.stock > 0 ORDER BY s.sort_order`,
      [productIds],
    );
    const map = new Map<number, string[]>();
    for (const r of rows) map.set(r.product_id, [...(map.get(r.product_id) ?? []), r.label]);
    return map;
  },

  variants: (productId: number) =>
    query(
      `SELECT v.id, v.color, v.stock, COALESCE(v.price, p.price) AS regular_price,
       ${effectivePriceSql("COALESCE(v.price, p.price)")} AS price, v.image_url, s.label, s.eu, s.us, s.cm
       FROM product_variants v JOIN sizes s ON s.id = v.size_id JOIN products p ON p.id = v.product_id
       WHERE v.product_id = ? ORDER BY v.color, s.sort_order`,
      [productId],
    ),

  images: (productId: number) => query("SELECT id, color, url, sort_order FROM product_images WHERE product_id = ? ORDER BY sort_order, id", [productId]),

  categories: (productId: number) =>
    query("SELECT c.id, c.name, c.slug FROM product_categories pc JOIN categories c ON c.id = pc.category_id WHERE pc.product_id = ? ORDER BY c.id", [productId]),

  async idBySlug(slug: string) {
    const [r] = await query("SELECT id FROM products WHERE slug = ?", [slug]);
    return r?.id as number | undefined;
  },
};

export const adminProductRepository = {
  async list(q: BuiltQuery, limit: number, offset: number) {
    const rows = await query(`${SUMMARY_SELECT} WHERE ${q.where.replace('p.is_active = 1 AND p.deleted_at IS NULL', 'p.deleted_at IS NULL')} ORDER BY ${q.orderBy} LIMIT ? OFFSET ?`, [...q.args, limit, offset]);
    const [{ total }] = await query(`SELECT COUNT(*) AS total FROM products p JOIN brands b ON b.id = p.brand_id WHERE ${q.where.replace('p.is_active = 1 AND p.deleted_at IS NULL', 'p.deleted_at IS NULL')}`, q.args);
    return { rows, total: Number(total) };
  },

  async findById(id: number) {
    const rows = await query(`${SUMMARY_SELECT} WHERE p.id = ?`, [id]);
    return rows[0] as Row | undefined;
  },

  async findByIdWithDetails(id: number) {
    const product = await this.findById(id);
    if (!product) return null;
    
    const [variants, images, categories] = await Promise.all([
      query(`SELECT v.id, v.size_id, v.color, v.price, v.stock, v.image_url FROM product_variants v WHERE v.product_id = ? ORDER BY v.color, v.id`, [id]),
      query(`SELECT id, color, url, label, sort_order FROM product_images WHERE product_id = ? ORDER BY sort_order, id`, [id]),
      query(`SELECT category_id FROM product_categories WHERE product_id = ?`, [id]),
    ]);

    return { product, variants, images, categories };
  },

  async checkSlugExists(slug: string, excludeId?: number): Promise<boolean> {
    const args = excludeId ? [slug, excludeId] : [slug];
    const sql = excludeId
      ? `SELECT 1 FROM products WHERE slug = ? AND id <> ? LIMIT 1`
      : `SELECT 1 FROM products WHERE slug = ? LIMIT 1`;
    const rows = await query(sql, args);
    return rows.length > 0;
  },

  async create(data: any, connection?: PoolConnection) {
    const pool = connection ?? getPool();
    const [res] = await pool.execute<any>(
      `INSERT INTO products (
        name, slug, brand_id, category_id, product_code, short_description, description,
        gender, price, original_price, condition_code, inventory_type, is_authenticated,
        total_auth_score, verified_date, is_active, is_featured, is_new_arrival, is_best_seller,
        sale_price, sale_start, sale_end
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.name, data.slug, data.brand_id, data.category_id, data.product_code || null,
        data.short_description || null, data.description || null, data.gender || 'unisex',
        data.price, data.original_price ?? null, data.condition_code || 'NEW',
        data.inventory_type || 'new100', data.is_authenticated ? 1 : 0,
        data.total_auth_score || 0, data.verified_date || null, data.is_active ? 1 : 0,
        data.is_featured ? 1 : 0, data.is_new_arrival ? 1 : 0, data.is_best_seller ? 1 : 0,
        data.sale_price ?? null, data.sale_start?.slice(0, 19).replace("T", " ") ?? null,
        data.sale_end?.slice(0, 19).replace("T", " ") ?? null,
      ]
    );
    return res.insertId;
  },

  async update(id: number, data: any, connection?: PoolConnection) {
    const pool = connection ?? getPool();
    const fields: string[] = [];
    const values: any[] = [];
    
    const fieldsToUpdate = [
      'name', 'slug', 'brand_id', 'category_id', 'product_code', 'short_description',
      'description', 'gender', 'price', 'original_price', 'condition_code', 'inventory_type',
      'is_authenticated', 'total_auth_score', 'verified_date', 'is_active', 'is_featured',
      'is_new_arrival', 'is_best_seller', 'sale_price', 'sale_start', 'sale_end'
    ];

    for (const field of fieldsToUpdate) {
      if (field in data) {
        fields.push(`${field} = ?`);
        const val = data[field];
        if (typeof val === 'boolean') {
          values.push(val ? 1 : 0);
        } else if ((field === 'sale_start' || field === 'sale_end') && val) {
          values.push(val.slice(0, 19).replace("T", " "));
        } else {
          values.push(val ?? null);
        }
      }
    }

    if (fields.length === 0) return;

    values.push(id);
    await pool.execute(
      `UPDATE products SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
  },

  async softDelete(id: number) {
    const pool = getPool();
    await pool.execute(
      `UPDATE products SET deleted_at = NOW(), is_active = 0 WHERE id = ?`,
      [id]
    );
  },

  async updateCategories(productId: number, categoryIds: number[], connection?: PoolConnection) {
    const pool = connection ?? getPool();
    await pool.execute(`DELETE FROM product_categories WHERE product_id = ?`, [productId]);
    
    if (categoryIds.length > 0) {
      const values = categoryIds.map(cid => [productId, cid]);
      for (const val of values) {
        await pool.execute(
          `INSERT INTO product_categories (product_id, category_id) VALUES (?, ?)`,
          val
        );
      }
    }
  },
  async createWithCategories(data: any) {
    const connection = await getPool().getConnection();
    try {
      await connection.beginTransaction();
      const id = await this.create(data, connection);
      await this.updateCategories(id, [...new Set<number>(data.categories)], connection);
      await connection.commit();
      return id;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally { connection.release(); }
  },
  async updateWithCategories(id: number, data: any) {
    const connection = await getPool().getConnection();
    try {
      await connection.beginTransaction();
      await this.update(id, data, connection);
      await this.updateCategories(id, [...new Set<number>(data.categories)], connection);
      await connection.commit();
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally { connection.release(); }
  },
};

export const adminVariantRepository = {
  async list(productId: number) {
    return query(
      `SELECT v.id, v.product_id, v.size_id, v.color, v.price, v.stock, v.image_url, s.label
       FROM product_variants v JOIN sizes s ON s.id = v.size_id
       WHERE v.product_id = ? ORDER BY v.color, s.sort_order`,
      [productId]
    );
  },

  async findById(id: number) {
    const rows = await query(`SELECT * FROM product_variants WHERE id = ?`, [id]);
    return rows[0] as Row | undefined;
  },

  async create(data: any) {
    const pool = getPool();
    const [res] = await pool.execute<any>(
      `INSERT INTO product_variants (product_id, size_id, color, price, stock, image_url)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [data.product_id, data.size_id, data.color, data.price ?? null, data.stock, data.image_url || null]
    );
    return res.insertId;
  },

  async update(id: number, data: any) {
    const pool = getPool();
    const updates: string[] = [];
    const values: any[] = [];

    if ('size_id' in data) { updates.push('size_id = ?'); values.push(data.size_id); }
    if ('color' in data) { updates.push('color = ?'); values.push(data.color); }
    if ('price' in data) { updates.push('price = ?'); values.push(data.price ?? null); }
    if ('stock' in data) { updates.push('stock = ?'); values.push(data.stock); }
    if ('image_url' in data) { updates.push('image_url = ?'); values.push(data.image_url || null); }

    if (updates.length === 0) return;
    values.push(id);
    
    await pool.execute(
      `UPDATE product_variants SET ${updates.join(', ')} WHERE id = ?`,
      values
    );
  },

  async delete(id: number) {
    const pool = getPool();
    await pool.execute(`DELETE FROM product_variants WHERE id = ?`, [id]);
  },

  async checkDuplicate(productId: number, sizeId: number, color: string, excludeId?: number): Promise<boolean> {
    const args = excludeId
      ? [productId, sizeId, color, excludeId]
      : [productId, sizeId, color];
    const sql = excludeId
      ? `SELECT 1 FROM product_variants WHERE product_id = ? AND size_id = ? AND color = ? AND id <> ? LIMIT 1`
      : `SELECT 1 FROM product_variants WHERE product_id = ? AND size_id = ? AND color = ? LIMIT 1`;
    const rows = await query(sql, args);
    return rows.length > 0;
  },
};

export const adminImageRepository = {
  async list(productId: number) {
    return query(
      `SELECT id, product_id, color, url, label, sort_order FROM product_images WHERE product_id = ? ORDER BY sort_order, id`,
      [productId]
    );
  },

  async findById(id: number) {
    const rows = await query(`SELECT * FROM product_images WHERE id = ?`, [id]);
    return rows[0] as Row | undefined;
  },

  async create(data: any) {
    const pool = getPool();
    const [res] = await pool.execute<any>(
      `INSERT INTO product_images (product_id, color, url, label, sort_order)
       VALUES (?, ?, ?, ?, ?)`,
      [data.product_id, data.color || null, data.url, data.label || null, data.sort_order || 0]
    );
    return res.insertId;
  },

  async update(id: number, data: any) {
    const pool = getPool();
    const updates: string[] = [];
    const values: any[] = [];

    if ('color' in data) { updates.push('color = ?'); values.push(data.color || null); }
    if ('label' in data) { updates.push('label = ?'); values.push(data.label || null); }
    if ('sort_order' in data) { updates.push('sort_order = ?'); values.push(data.sort_order); }

    if (updates.length === 0) return;
    values.push(id);
    
    await pool.execute(
      `UPDATE product_images SET ${updates.join(', ')} WHERE id = ?`,
      values
    );
  },

  async delete(id: number) {
    const pool = getPool();
    await pool.execute(`DELETE FROM product_images WHERE id = ?`, [id]);
  },

  async updateThumbnail(productId: number, imageId: number | null) {
    const pool = getPool();
    const imageUrl = imageId
      ? (await query(`SELECT url FROM product_images WHERE id = ?`, [imageId]))[0]?.url
      : null;
    
    await pool.execute(
      `UPDATE products SET thumbnail_url = ? WHERE id = ?`,
      [imageUrl || null, productId]
    );
  },

  async reorder(productId: number, imageIds: number[]) {
    const connection = await getPool().getConnection();
    try {
      await connection.beginTransaction();
      for (let i = 0; i < imageIds.length; i++) {
        await connection.execute("UPDATE product_images SET sort_order = ? WHERE id = ? AND product_id = ?", [i, imageIds[i], productId]);
      }
      await connection.commit();
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally { connection.release(); }
  },
};

export const adminBrandRepository = {
  async list() {
    return query(`SELECT id, name, slug, logo_url, description, is_active FROM brands ORDER BY name`);
  },

  async findById(id: number) {
    const rows = await query(`SELECT * FROM brands WHERE id = ?`, [id]);
    return rows[0] as Row | undefined;
  },

  async create(data: any) {
    const pool = getPool();
    const [res] = await pool.execute<any>(
      `INSERT INTO brands (name, slug, logo_url, description, is_active)
       VALUES (?, ?, ?, ?, ?)`,
      [data.name, data.slug || '', data.logo_url || null, data.description || null, data.is_active ? 1 : 0]
    );
    return res.insertId;
  },

  async update(id: number, data: any) {
    const pool = getPool();
    const updates: string[] = [];
    const values: any[] = [];

    if ('name' in data) { updates.push('name = ?'); values.push(data.name); }
    if (data.slug !== undefined) { updates.push('slug = ?'); values.push(data.slug); }
    if ('logo_url' in data) { updates.push('logo_url = ?'); values.push(data.logo_url || null); }
    if ('description' in data) { updates.push('description = ?'); values.push(data.description || null); }
    if ('is_active' in data) { updates.push('is_active = ?'); values.push(data.is_active ? 1 : 0); }

    if (updates.length === 0) return;
    values.push(id);
    
    await pool.execute(
      `UPDATE brands SET ${updates.join(', ')} WHERE id = ?`,
      values
    );
  },

  async delete(id: number) {
    const pool = getPool();
    await pool.execute(`DELETE FROM brands WHERE id = ?`, [id]);
  },

  async checkSlugExists(slug: string, excludeId?: number): Promise<boolean> {
    const args = excludeId ? [slug, excludeId] : [slug];
    const sql = excludeId
      ? `SELECT 1 FROM brands WHERE slug = ? AND id <> ? LIMIT 1`
      : `SELECT 1 FROM brands WHERE slug = ? LIMIT 1`;
    const rows = await query(sql, args);
    return rows.length > 0;
  },

  async hasProducts(id: number): Promise<boolean> {
    const rows = await query(`SELECT 1 FROM products WHERE brand_id = ? LIMIT 1`, [id]);
    return rows.length > 0;
  },
  async hasCampaigns(id: number): Promise<boolean> {
    return (await query(`SELECT 1 FROM sale_campaign_targets WHERE target_type = 'brand' AND target_id = ? LIMIT 1`, [id])).length > 0;
  },
};

export const adminCategoryRepository = {
  async list() {
    return query(`SELECT id, name, slug FROM categories ORDER BY name`);
  },

  async findById(id: number) {
    const rows = await query(`SELECT * FROM categories WHERE id = ?`, [id]);
    return rows[0] as Row | undefined;
  },

  async create(data: any) {
    const pool = getPool();
    const [res] = await pool.execute<any>(
      `INSERT INTO categories (name, slug) VALUES (?, ?)`,
      [data.name, data.slug || '']
    );
    return res.insertId;
  },

  async update(id: number, data: any) {
    const pool = getPool();
    const updates: string[] = [];
    const values: any[] = [];

    if ('name' in data) { updates.push('name = ?'); values.push(data.name); }
    if (data.slug !== undefined) { updates.push('slug = ?'); values.push(data.slug); }

    if (updates.length === 0) return;
    values.push(id);
    
    await pool.execute(
      `UPDATE categories SET ${updates.join(', ')} WHERE id = ?`,
      values
    );
  },

  async delete(id: number) {
    const pool = getPool();
    await pool.execute(`DELETE FROM categories WHERE id = ?`, [id]);
  },

  async checkSlugExists(slug: string, excludeId?: number): Promise<boolean> {
    const args = excludeId ? [slug, excludeId] : [slug];
    const sql = excludeId
      ? `SELECT 1 FROM categories WHERE slug = ? AND id <> ? LIMIT 1`
      : `SELECT 1 FROM categories WHERE slug = ? LIMIT 1`;
    const rows = await query(sql, args);
    return rows.length > 0;
  },

  async hasProducts(id: number): Promise<boolean> {
    const rows = await query(`SELECT 1 FROM products WHERE category_id = ? UNION ALL SELECT 1 FROM product_categories WHERE category_id = ? LIMIT 1`, [id, id]);
    return rows.length > 0;
  },
  async hasCampaigns(id: number): Promise<boolean> {
    return (await query(`SELECT 1 FROM sale_campaign_targets WHERE target_type = 'category' AND target_id = ? LIMIT 1`, [id])).length > 0;
  },
};

export const adminBannerRepository = {
  async list() {
    return query(`SELECT id, title, image_url, link_url, sort_order, is_active, start_at, end_at FROM banners ORDER BY sort_order, id`);
  },

  async findById(id: number) {
    const rows = await query(`SELECT * FROM banners WHERE id = ?`, [id]);
    return rows[0] as Row | undefined;
  },

  async create(data: any) {
    const pool = getPool();
    const [res] = await pool.execute<any>(
      `INSERT INTO banners (title, image_url, link_url, sort_order, is_active, start_at, end_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [data.title, data.image_url, data.link_url || null, data.sort_order || 0, data.is_active ? 1 : 0, data.start_at?.slice(0, 19).replace("T", " ") ?? null, data.end_at?.slice(0, 19).replace("T", " ") ?? null]
    );
    return res.insertId;
  },

  async update(id: number, data: any) {
    const pool = getPool();
    const updates: string[] = [];
    const values: any[] = [];

    if ('title' in data) { updates.push('title = ?'); values.push(data.title); }
    if ('image_url' in data) { updates.push('image_url = ?'); values.push(data.image_url); }
    if ('link_url' in data) { updates.push('link_url = ?'); values.push(data.link_url || null); }
    if ('sort_order' in data) { updates.push('sort_order = ?'); values.push(data.sort_order); }
    if ('is_active' in data) { updates.push('is_active = ?'); values.push(data.is_active ? 1 : 0); }
    if ('start_at' in data) { updates.push('start_at = ?'); values.push(data.start_at?.slice(0, 19).replace("T", " ") ?? null); }
    if ('end_at' in data) { updates.push('end_at = ?'); values.push(data.end_at?.slice(0, 19).replace("T", " ") ?? null); }

    if (updates.length === 0) return;
    values.push(id);
    
    await pool.execute(
      `UPDATE banners SET ${updates.join(', ')} WHERE id = ?`,
      values
    );
  },

  async delete(id: number) {
    const pool = getPool();
    await pool.execute(`DELETE FROM banners WHERE id = ?`, [id]);
  },
};

export const siteRepository = {
  banners: () => query("SELECT id, title, image_url, link_url FROM banners WHERE is_active = 1 AND (start_at IS NULL OR start_at <= UTC_TIMESTAMP()) AND (end_at IS NULL OR end_at > UTC_TIMESTAMP()) ORDER BY sort_order, id"),
  brands: () => query("SELECT id, name, slug, logo_url AS brand_logo FROM brands WHERE is_active = 1 ORDER BY name"),
  categories: () => query("SELECT id, name, slug FROM categories WHERE slug <> 'phu-kien' ORDER BY id"),
  sizes: () => query("SELECT label, eu, us, cm, kind FROM sizes WHERE is_active = 1 ORDER BY sort_order"),
  async settings() {
    const [r] = await query("SELECT * FROM site_settings WHERE id = 1");
    return r as Row | undefined;
  },
  async insertContact(m: { name: string; phone?: string; email?: string; productId?: number; message: string }) {
    const [res] = await getPool().execute<any>(
      "INSERT INTO contact_messages (name, phone, email, product_id, message) VALUES (?, ?, ?, ?, ?)",
      [m.name, m.phone ?? null, m.email ?? null, m.productId ?? null, m.message],
    );
    return res.insertId as number;
  },
};

