import { type NextRequest } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/server/adminAuth";
import { json, handleError } from "@/server/http";
import { adminProductSchema } from "@/server/query";
import { adminProductRepository } from "@/server/repositories";
import { generateSlug, ensureUniqueSlug } from "@/server/slug";

export const dynamic = "force-dynamic";

const listSchema = z.object({
  q: z.preprocess(v => v === null ? undefined : v, z.string().optional()),
  brand: z.preprocess(v => v === null ? undefined : v, z.coerce.number().int().positive().optional()),
  category: z.preprocess(v => v === null ? undefined : v, z.coerce.number().int().positive().optional()),
  active: z.preprocess(v => v === null ? 'all' : v, z.enum(['0', '1', 'all']).default('all')),
  type: z.preprocess(v => v === null ? 'shoe' : v, z.enum(['shoe', 'accessory']).default('shoe')),
  page: z.preprocess(v => v === null ? 1 : v, z.coerce.number().int().min(1).default(1)),
  limit: z.preprocess(v => v === null ? 20 : v, z.coerce.number().int().min(1).max(100).default(20)),
});

export async function GET(request: NextRequest) {
  try {
    await requireAdmin(request);

    const { searchParams } = request.nextUrl;
    const filters = listSchema.parse({
      q: searchParams.get('q'),
      brand: searchParams.get('brand'),
      category: searchParams.get('category'),
      active: searchParams.get('active'),
      type: searchParams.get('type'),
      page: searchParams.get('page'),
      limit: searchParams.get('limit'),
    });

    const where: string[] = ["p.deleted_at IS NULL"];
    const args: any[] = [];

    if (filters.q) {
      where.push("(p.name LIKE ? OR p.product_code LIKE ?)");
      const like = `%${filters.q.replace(/[%_\\]/g, "\\$&")}%`;
      args.push(like, like);
    }

    if (filters.brand) {
      where.push("p.brand_id = ?");
      args.push(filters.brand);
    }

    if (filters.category) {
      where.push("EXISTS (SELECT 1 FROM product_categories WHERE product_id = p.id AND category_id = ?)");
      args.push(filters.category);
    }

    // "Giày" and "Phụ kiện" admin menus: split on the main category.
    where.push(filters.type === "accessory"
      ? "p.category_id IN (SELECT id FROM categories WHERE slug = 'phu-kien')"
      : "p.category_id NOT IN (SELECT id FROM categories WHERE slug = 'phu-kien')");

    if (filters.active !== 'all') {
      where.push("p.is_active = ?");
      args.push(filters.active === '1' ? 1 : 0);
    }

    const whereClause = where.join(" AND ");
    const pool = require("@/server/db").getPool();
    
    const offset = (filters.page - 1) * filters.limit;
    const [rows] = await pool.query(
      `SELECT p.*, b.name AS brand_name, COALESCE((SELECT SUM(v.stock) FROM product_variants v WHERE v.product_id = p.id), 0) AS total_stock
       FROM products p JOIN brands b ON b.id = p.brand_id
       WHERE ${whereClause}
       ORDER BY p.created_at DESC
       LIMIT ? OFFSET ?`,
      [...args, filters.limit, offset]
    );

    const [countResult] = await pool.query(
      `SELECT COUNT(*) AS total FROM products p WHERE ${whereClause}`,
      args
    );

    return json({
      items: rows,
      total: (countResult as any)[0].total,
      page: filters.page,
      limit: filters.limit,
    });
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdmin(request);

    const body = await request.json();
    const data = adminProductSchema.parse(body);

    // Generate slug if not provided
    let slug = data.slug;
    if (!slug) {
      slug = generateSlug(data.name);
      // The slug field is no longer on the add form, so make a duplicate name unique instead of failing.
      if (slug) slug = await ensureUniqueSlug(slug, (s) => adminProductRepository.checkSlugExists(s));
    }
    if (!slug) return json({ message: "Vui lòng nhập đường dẫn sản phẩm hợp lệ" }, 400);
    if (!data.categories.includes(data.category_id)) data.categories.push(data.category_id);

    // Check for unique slug
    if (await adminProductRepository.checkSlugExists(slug)) {
      return json({ message: "Slug đã tồn tại", fields: { slug: "Slug này đã được sử dụng" } }, 409);
    }

    // A new product has no images yet, so it starts hidden until it has at least 6.
    const id = await adminProductRepository.createWithCategories({ ...data, slug, is_active: false });

    const product = await adminProductRepository.findById(id);
    return json({ id, ...product }, 201);
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}
