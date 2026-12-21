export type Row = Record<string, any>;

export const CONDITION_LABELS: Record<string, string> = {
  NEW: "Mới 100%",
  S: "S — Như mới",
  A: "A — 90%",
  B: "B — 80%",
  C: "C — Khá cũ",
};

export const GENDER_LABELS: Record<string, string> = { men: "Giày nam", women: "Giày nữ", unisex: "Unisex", kids: "Trẻ em" };

export const brandRef = (r: Row) => ({ id: r.brand_id, name: r.brand_name, slug: r.brand_slug, logoUrl: r.brand_logo ?? null });

export function toSummary(r: Row, sizes: string[] = []) {
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    brand: brandRef(r),
    price: Number(r.effective_price ?? r.price),
    regularPrice: Number(r.price),
    originalPrice: r.original_price ?? null,
    thumbnailUrl: r.thumbnail_url || `/api/placeholder?text=${encodeURIComponent(r.name)}`,
    availableSizes: sizes,
    totalStock: Number(r.total_stock ?? 0),
    condition: r.condition_code,
    // Older rows can be inventory_type=used with condition_code=NEW; "used" wins so they never show as brand new.
    conditionLabel: r.inventory_type === "used" && r.condition_code === "NEW"
      ? "Đã qua sử dụng"
      : CONDITION_LABELS[r.condition_code] ?? r.condition_code,
    inventoryType: r.inventory_type,
    isNewArrival: !!r.is_new_arrival,
    isAuthenticated: !!r.is_authenticated,
    authId: r.auth_id ?? null,
    productCode: r.product_code ?? null,
    isAccessory: !!r.is_accessory,
  };
}

export const toSize = (r: Row) => ({ label: r.label, eu: r.eu, us: r.us, cm: r.cm, kind: (r.kind ?? "shoe") as "shoe" | "accessory" });
