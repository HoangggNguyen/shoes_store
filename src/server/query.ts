import { z } from "zod";

const emptyToUndef = (v: unknown) => (v === "" || v === null ? undefined : v);
const optStr = z.preprocess(emptyToUndef, z.string().trim().max(100).optional());
const optInt = (min: number, max: number) => z.preprocess(emptyToUndef, z.coerce.number().int().min(min).max(max).optional());

export const SORTS = ["newest", "price_asc", "price_desc", "auth_score"] as const;

export const listQuerySchema = z.object({
  inventoryType: z.preprocess(emptyToUndef, z.enum(["all", "new100", "used"]).default("all")),
  q: optStr,
  brand: optStr,
  category: optStr,
  size: optStr,
  condition: z.preprocess(emptyToUndef, z.enum(["NEW", "S", "A", "B", "C", "used"]).optional()),
  gender: z.preprocess(emptyToUndef, z.enum(["men", "women", "unisex", "kids"]).optional()),
  minPrice: optInt(0, 1_000_000_000),
  maxPrice: optInt(0, 1_000_000_000),
  sort: z.preprocess(emptyToUndef, z.enum(SORTS).default("newest")),
  page: z.preprocess(emptyToUndef, z.coerce.number().int().min(1).default(1)),
  limit: z.preprocess(emptyToUndef, z.coerce.number().int().min(1).max(60).default(24)),
});
export type ListQuery = z.infer<typeof listQuerySchema>;

// Sort is whitelisted: never interpolate user input into SQL.
const ORDER_BY: Record<(typeof SORTS)[number], string> = {
  newest: "p.created_at DESC, p.id DESC",
  price_asc: "p.price ASC, p.id DESC",
  price_desc: "p.price DESC, p.id DESC",
  auth_score: "p.total_auth_score DESC, p.created_at DESC",
};

export interface BuiltQuery {
  where: string;
  args: (string | number)[];
  orderBy: string;
}

export function buildListQuery(f: ListQuery): BuiltQuery {
  const w: string[] = ["p.is_active = 1", "p.deleted_at IS NULL"];
  const args: (string | number)[] = [];
  if (f.inventoryType !== "all") { w.push("p.inventory_type = ?"); args.push(f.inventoryType); }
  if (f.q) {
    w.push("(p.name LIKE ? OR p.product_code LIKE ? OR b.name LIKE ?)");
    const like = `%${f.q.replace(/[%_\\]/g, "\\$&")}%`;
    args.push(like, like, like);
  }
  if (f.brand) { w.push("b.slug = ?"); args.push(f.brand.toLowerCase().replace(/\s+/g, "-")); }
  if (f.category) {
    w.push("EXISTS (SELECT 1 FROM product_categories pc JOIN categories c ON c.id = pc.category_id WHERE pc.product_id = p.id AND c.slug = ?)");
    args.push(f.category);
  }
  if (f.size) {
    w.push("EXISTS (SELECT 1 FROM product_variants v2 JOIN sizes s ON s.id = v2.size_id WHERE v2.product_id = p.id AND s.label = ? AND v2.stock > 0)");
    args.push(f.size);
  }
  if (f.condition === "used") w.push("p.condition_code <> 'NEW'");
  else if (f.condition) { w.push("p.condition_code = ?"); args.push(f.condition); }
  if (f.gender) { w.push("p.gender = ?"); args.push(f.gender); }
  if (f.minPrice !== undefined) { w.push("p.price >= ?"); args.push(f.minPrice); }
  if (f.maxPrice !== undefined) { w.push("p.price <= ?"); args.push(f.maxPrice); }
  return { where: w.join(" AND "), args, orderBy: ORDER_BY[f.sort] };
}

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  phone: z.preprocess(emptyToUndef, z.string().trim().max(30).optional()),
  email: z.preprocess(emptyToUndef, z.string().trim().email().max(150).optional()),
  productSlug: z.preprocess(emptyToUndef, z.string().trim().max(200).optional()),
  message: z.string().trim().min(5).max(2000),
});
export type ContactInput = z.infer<typeof contactSchema>;

// Admin schemas
export const adminProductSchema = z.object({
  name: z.string().trim().min(1).max(200),
  slug: z.string().trim().max(200).optional(),
  brand_id: z.coerce.number().int().positive(),
  category_id: z.coerce.number().int().positive(),
  product_code: z.preprocess(emptyToUndef, z.string().trim().max(50).optional()),
  short_description: z.preprocess(emptyToUndef, z.string().trim().max(255).optional()),
  description: z.preprocess(emptyToUndef, z.string().optional()),
  gender: z.enum(['men', 'women', 'unisex', 'kids']).default('unisex'),
  price: z.coerce.number().min(0),
  original_price: z.preprocess(emptyToUndef, z.coerce.number().min(0).optional()),
  condition_code: z.enum(['NEW', 'S', 'A', 'B', 'C']).default('NEW'),
  inventory_type: z.enum(['new100', 'used']).default('new100'),
  is_authenticated: z.preprocess(v => v === true || v === 'true' || v === 1 || v === '1', z.boolean()).default(true),
  total_auth_score: z.preprocess(emptyToUndef, z.coerce.number().int().min(0).max(100).optional()),
  verified_date: z.preprocess(emptyToUndef, z.string().date().optional()),
  is_active: z.preprocess(v => v === true || v === 'true' || v === 1 || v === '1', z.boolean()).default(true),
  is_featured: z.preprocess(v => v === true || v === 'true' || v === 1 || v === '1', z.boolean()).default(false),
  is_new_arrival: z.preprocess(v => v === true || v === 'true' || v === 1 || v === '1', z.boolean()).default(false),
  is_best_seller: z.preprocess(v => v === true || v === 'true' || v === 1 || v === '1', z.boolean()).default(false),
  categories: z.array(z.coerce.number().int().positive()).optional().default([]),
});
export type AdminProductInput = z.infer<typeof adminProductSchema>;

export const adminVariantSchema = z.object({
  size_id: z.coerce.number().int().positive(),
  color: z.string().trim().min(1).max(50),
  price: z.preprocess(emptyToUndef, z.coerce.number().int().min(0).optional()),
  stock: z.coerce.number().int().min(0),
  image_url: z.preprocess(emptyToUndef, z.string().url().max(500).optional()),
});
export type AdminVariantInput = z.infer<typeof adminVariantSchema>;

export const adminImageSchema = z.object({
  url: z.string().url(),
  color: z.preprocess(emptyToUndef, z.string().trim().max(50).optional()),
  label: z.preprocess(emptyToUndef, z.string().trim().max(100).optional()),
});
export type AdminImageInput = z.infer<typeof adminImageSchema>;

export const adminBrandSchema = z.object({
  name: z.string().trim().min(1).max(100),
  slug: z.preprocess(emptyToUndef, z.string().trim().max(120).optional()),
  logo_url: z.preprocess(emptyToUndef, z.string().url().max(500).optional()),
  description: z.preprocess(emptyToUndef, z.string().trim().max(255).optional()),
  is_active: z.preprocess(v => v === true || v === 'true' || v === 1 || v === '1', z.boolean()).default(true),
});
export type AdminBrandInput = z.infer<typeof adminBrandSchema>;

export const adminCategorySchema = z.object({
  name: z.string().trim().min(1).max(100),
  slug: z.preprocess(emptyToUndef, z.string().trim().max(120).optional()),
});
export type AdminCategoryInput = z.infer<typeof adminCategorySchema>;

export const adminBannerSchema = z.object({
  title: z.string().trim().min(1).max(255),
  image_url: z.string().url(),
  link_url: z.preprocess(emptyToUndef, z.string().url().optional()),
  sort_order: z.preprocess(emptyToUndef, z.coerce.number().int().min(0).optional()).default(0),
  is_active: z.preprocess(v => v === true || v === 'true' || v === 1 || v === '1', z.boolean()).default(true),
});
export type AdminBannerInput = z.infer<typeof adminBannerSchema>;

export const adminSettingsSchema = z.object({
  site_name: z.string().trim().min(1).max(100).optional(),
  logo_url: z.preprocess(emptyToUndef, z.string().url().max(500).optional()),
  hotline: z.preprocess(emptyToUndef, z.string().trim().max(30).optional()),
  email: z.preprocess(emptyToUndef, z.string().email().optional()),
  address: z.preprocess(emptyToUndef, z.string().trim().max(500).optional()),
  open_hours: z.preprocess(emptyToUndef, z.string().trim().max(255).optional()),
  map_url: z.preprocess(emptyToUndef, z.string().url().optional()),
  footer_text: z.preprocess(emptyToUndef, z.string().optional()),
  shipping_policy: z.preprocess(emptyToUndef, z.string().optional()),
  return_policy: z.preprocess(emptyToUndef, z.string().optional()),
  facebook_url: z.preprocess(emptyToUndef, z.string().url().optional()),
  instagram_url: z.preprocess(emptyToUndef, z.string().url().optional()),
  tiktok_url: z.preprocess(emptyToUndef, z.string().url().optional()),
});
export type AdminSettingsInput = z.infer<typeof adminSettingsSchema>;

