import { productRepository as products, siteRepository as site } from "./repositories";
import { buildListQuery, type ContactInput, type ListQuery } from "./query";
import { CONDITION_LABELS, GENDER_LABELS, toSize, toSummary, type Row } from "./mappers";

async function summaries(rows: Row[]) {
  const sizes = await products.availableSizes(rows.map((r) => r.id));
  return rows.map((r) => toSummary(r, sizes.get(r.id) ?? []));
}

export const catalogService = {
  async listProducts(f: ListQuery) {
    const { rows, total } = await products.list(buildListQuery(f), f.limit, (f.page - 1) * f.limit);
    return { items: await summaries(rows), total, page: f.page, limit: f.limit, totalPages: Math.max(1, Math.ceil(total / f.limit)) };
  },

  async getProduct(slug: string) {
    const row = await products.findBySlug(slug);
    if (!row) return null;
    const [sizes, variants, images, categories] = await Promise.all([
      products.availableSizes([row.id]),
      products.variants(row.id),
      products.images(row.id),
      products.categories(row.id),
    ]);
    const colorGalleries = [...new Set(images.filter((i) => i.color).map((i) => i.color as string))].map((color) => ({
      color,
      images: images.filter((i) => i.color === color).map((i) => i.url as string),
    }));
    const cat = categories.find((c) => c.id === row.category_id) ?? categories[0];
    return {
      ...toSummary(row, sizes.get(row.id) ?? []),
      category: cat ?? null,
      categories,
      gender: row.gender,
      shortDescription: row.short_description ?? null,
      description: row.description ?? "",
      verifiedDate: row.verified_date ? new Date(row.verified_date).toISOString().slice(0, 10) : null,
      totalAuthScore: row.total_auth_score,
      ratingAverage: row.rating_average,
      ratingCount: row.rating_count,
      images: images.filter((i) => !i.color).map((i) => i.url as string),
      colorGalleries,
      variants: variants.map((v) => ({
        id: v.id,
        size: toSize(v),
        color: v.color,
        price: Number(v.price),
        regularPrice: Number(v.regular_price),
        stock: v.stock,
        imageUrl: v.image_url ?? null,
      })),
    };
  },

  async related(slug: string) {
    const row = await products.findBySlug(slug);
    if (!row) return null;
    return { items: await summaries(await products.related(row.id, row.brand_id, row.category_id, 8)) };
  },

  async filters() {
    const [brands, categories, sizes] = await Promise.all([site.brands(), site.categories(), site.sizes()]);
    return {
      brands: brands.map((b) => ({ id: b.id, name: b.name, slug: b.slug, logoUrl: b.brand_logo ?? null })),
      categories,
      sizes: sizes.map((s) => ({ ...toSize(s), kind: s.kind ?? "shoe" })),
      conditions: Object.entries(CONDITION_LABELS).map(([code, label]) => ({ code, label })),
      genders: Object.entries(GENDER_LABELS).map(([code, label]) => ({ code, label })),
    };
  },

  async home() {
    const [banners, brands, featured] = await Promise.all([site.banners(), site.brands(), products.featured(12)]);
    return {
      banners: banners.map((b) => ({ id: b.id, title: b.title, imageUrl: b.image_url, linkUrl: b.link_url ?? null })),
      brands: brands.map((b) => ({ id: b.id, name: b.name, slug: b.slug, logoUrl: b.brand_logo ?? null })),
      featured: await summaries(featured),
    };
  },

  async siteSettings() {
    const s = await site.settings();
    if (!s) return null;
    return {
      siteName: s.site_name,
      logoUrl: s.logo_url ?? null,
      hotline: s.hotline ?? "",
      email: s.email ?? "",
      address: s.address ?? "",
      openHours: s.open_hours ?? "",
      mapUrl: s.map_url ?? null,
      socialLinks: { facebook: s.facebook_url ?? "", instagram: s.instagram_url ?? "", tiktok: s.tiktok_url ?? "" },
      zaloPhone: s.zalo_phone ?? "",
      footerText: s.footer_text ?? "",
      shippingPolicy: s.shipping_policy ?? "",
      returnPolicy: s.return_policy ?? "",
    };
  },

  async createContact(input: ContactInput) {
    const productId = input.productSlug ? await products.idBySlug(input.productSlug) : undefined;
    return site.insertContact({ name: input.name, phone: input.phone, email: input.email, productId, message: input.message });
  },
};
