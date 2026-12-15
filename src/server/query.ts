import { z } from "zod";
import { effectivePriceSql } from "./pricing.ts";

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
  price_asc: `${effectivePriceSql("p.price")} ASC, p.id DESC`,
  price_desc: `${effectivePriceSql("p.price")} DESC, p.id DESC`,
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
  if (f.minPrice !== undefined) { w.push(`${effectivePriceSql("p.price")} >= ?`); args.push(f.minPrice); }
  if (f.maxPrice !== undefined) { w.push(`${effectivePriceSql("p.price")} <= ?`); args.push(f.maxPrice); }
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
  price: z.preprocess(emptyToUndef, z.coerce.number().int().min(0).max(1_000_000_000)),
  original_price: z.preprocess(emptyToUndef, z.coerce.number().int().min(0).max(1_000_000_000).optional()),
  sale_price: z.preprocess(v => v === "" || v === null ? null : v, z.coerce.number().int().min(0).max(1_000_000_000).nullable().optional()),
  sale_start: z.preprocess(v => v === "" || v === null ? null : v, z.string().datetime().nullable().optional()),
  sale_end: z.preprocess(v => v === "" || v === null ? null : v, z.string().datetime().nullable().optional()),
  condition_code: z.enum(['NEW', 'S', 'A', 'B', 'C']).default('NEW'),
  inventory_type: z.enum(['new100', 'used']).default('new100'),
  is_authenticated: z.preprocess(v => v === undefined ? true : v === true || v === 'true' || v === 1 || v === '1', z.boolean()),
  total_auth_score: z.preprocess(emptyToUndef, z.coerce.number().int().min(0).max(100).optional()),
  verified_date: z.preprocess(emptyToUndef, z.string().date().optional()),
  is_active: z.preprocess(v => v === undefined ? true : v === true || v === 'true' || v === 1 || v === '1', z.boolean()),
  is_featured: z.preprocess(v => v === true || v === 'true' || v === 1 || v === '1', z.boolean()).default(false),
  is_new_arrival: z.preprocess(v => v === true || v === 'true' || v === 1 || v === '1', z.boolean()).default(false),
  is_best_seller: z.preprocess(v => v === true || v === 'true' || v === 1 || v === '1', z.boolean()).default(false),
  categories: z.array(z.coerce.number().int().positive()).optional().default([]),
}).superRefine((data, ctx) => {
  if (data.sale_price != null && data.sale_price > data.price) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["sale_price"], message: "Giá giảm không được lớn hơn giá bán" });
  if (data.sale_start && data.sale_end && data.sale_start >= data.sale_end) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["sale_end"], message: "Thời gian kết thúc phải sau thời gian bắt đầu" });
});
export type AdminProductInput = z.infer<typeof adminProductSchema>;

export const adminVariantSchema = z.object({
  size_id: z.coerce.number().int().positive(),
  color: z.string().trim().min(1).max(50),
  price: z.preprocess(emptyToUndef, z.coerce.number().int().min(0).optional()),
  stock: z.coerce.number().int().min(0),
  image_url: z.preprocess(emptyToUndef, z.union([
    z.string().url().max(500),
    z.string().regex(/^\/uploads\/[a-f0-9-]{36}\.(?:jpg|png|webp)$/),
  ]).optional()),
});
export type AdminVariantInput = z.infer<typeof adminVariantSchema>;

export const adminImageSchema = z.object({
  url: z.union([
    z.string().url().max(500),
    z.string().regex(/^\/uploads\/[a-f0-9-]{36}\.(?:jpg|png|webp)$/),
  ]),
  color: z.preprocess(emptyToUndef, z.string().trim().max(50).optional()),
  label: z.preprocess(emptyToUndef, z.string().trim().max(100).optional()),
});
export type AdminImageInput = z.infer<typeof adminImageSchema>;

export const adminBrandSchema = z.object({
  name: z.string().trim().min(1).max(100),
  slug: z.preprocess(emptyToUndef, z.string().trim().max(120).optional()),
  logo_url: z.preprocess(emptyToUndef, z.string().url().max(500).optional()),
  description: z.preprocess(emptyToUndef, z.string().trim().max(255).optional()),
  is_active: z.preprocess(v => v === undefined ? true : v === true || v === 'true' || v === 1 || v === '1', z.boolean()),
});
export type AdminBrandInput = z.infer<typeof adminBrandSchema>;

export const adminCategorySchema = z.object({
  name: z.string().trim().min(1).max(100),
  slug: z.preprocess(emptyToUndef, z.string().trim().max(120).optional()),
});
export type AdminCategoryInput = z.infer<typeof adminCategorySchema>;

export const adminBannerSchema = z.object({
  title: z.string().trim().min(1).max(200),
  image_url: z.union([z.string().url().max(500), z.string().regex(/^\/uploads\/[a-f0-9-]{36}\.(?:jpg|png|webp)$/)]),
  link_url: z.preprocess(emptyToUndef, z.union([z.string().url().max(500), z.string().regex(/^\/(?!\/)[^\s]*$/).max(500)]).optional()),
  sort_order: z.preprocess(emptyToUndef, z.coerce.number().int().min(0).optional()).default(0),
  is_active: z.preprocess(v => v === undefined ? true : v === true || v === 'true' || v === 1 || v === '1', z.boolean()),
  start_at: z.preprocess(emptyToUndef, z.string().datetime().optional()),
  end_at: z.preprocess(emptyToUndef, z.string().datetime().optional()),
}).refine(data => !data.start_at || !data.end_at || Date.parse(data.start_at) < Date.parse(data.end_at), { message: "Thời gian kết thúc phải sau thời gian bắt đầu", path: ["end_at"] });
export type AdminBannerInput = z.infer<typeof adminBannerSchema>;

export const campaignSchema = z.object({
  name: z.string().trim().min(1).max(255),
  discount_type: z.enum(["percent", "amount"]),
  discount_value: z.coerce.number().min(0).max(99_999_999.99),
  start_at: z.string().datetime(),
  end_at: z.string().datetime(),
  is_active: z.boolean(),
  targets: z.array(z.object({ target_type: z.enum(["product", "brand", "category"]), target_id: z.coerce.number().int().positive() })).min(1).max(1000),
}).superRefine((data, ctx) => {
  if (Date.parse(data.start_at) >= Date.parse(data.end_at)) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["end_at"], message: "Thời gian kết thúc phải sau thời gian bắt đầu" });
  if (data.discount_type === "percent" && data.discount_value > 100) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["discount_value"], message: "Mức giảm tối đa là 100%" });
  if (Math.abs(Math.round(data.discount_value * 100) - data.discount_value * 100) > 1e-6) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["discount_value"], message: "Tối đa hai chữ số thập phân" });
  if (data.discount_type === "amount" && !Number.isInteger(data.discount_value)) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["discount_value"], message: "Số tiền phải là số nguyên" });
  if (new Set(data.targets.map(t => `${t.target_type}:${t.target_id}`)).size !== data.targets.length) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["targets"], message: "Đối tượng bị trùng" });
});
export type CampaignInput = z.infer<typeof campaignSchema>;

const nullableText = (schema: z.ZodString) => z.preprocess(v => v === "" ? null : v, schema.nullable().optional());
export const adminSettingsSchema = z.object({
  site_name: z.string().trim().min(1).max(200).optional(),
  logo_url: nullableText(z.string().url().max(500)),
  hotline: nullableText(z.string().trim().max(30)),
  email: nullableText(z.string().email().max(150)),
  address: nullableText(z.string().trim().max(300)),
  open_hours: nullableText(z.string().trim().max(100)),
  map_url: nullableText(z.string().url().max(500)),
  footer_text: nullableText(z.string().max(300)),
  shipping_policy: nullableText(z.string()),
  return_policy: nullableText(z.string()),
  facebook_url: nullableText(z.string().url().max(500)),
  instagram_url: nullableText(z.string().url().max(500)),
  tiktok_url: nullableText(z.string().url().max(500)),
  zalo_phone: nullableText(z.string().trim().regex(/^[0-9+\s.-]{9,20}$/, "Số Zalo không hợp lệ")),
});
export type AdminSettingsInput = z.infer<typeof adminSettingsSchema>;

