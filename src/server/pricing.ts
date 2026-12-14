export type Discount = { type: "percent" | "amount"; value: number };
export type TimedDiscount = Discount & { start: Date | null; end: Date | null; active: boolean };

export function effectivePrice(basePrice: number, sale: { price: number; start: Date | null; end: Date | null } | null, campaigns: TimedDiscount[], now = new Date()): number {
  const inRange = (start: Date | null, end: Date | null) => (!start || start <= now) && (!end || now < end);
  let price = basePrice;
  if (sale && inRange(sale.start, sale.end)) price = Math.min(price, sale.price);
  for (const campaign of campaigns) {
    if (!campaign.active || !inRange(campaign.start, campaign.end)) continue;
    const discounted = campaign.type === "percent" ? Math.round(basePrice * (10000 - Math.round(campaign.value * 100)) / 10000) : basePrice - campaign.value;
    price = Math.min(price, discounted);
  }
  return Math.max(0, price);
}

// SQL counterpart is needed to filter and sort before pagination; keep parity with effectivePrice.
export function effectivePriceSql(base: "p.price" | "COALESCE(v.price, p.price)", excludedCampaignId?: number): string {
  if (excludedCampaignId !== undefined && (!Number.isSafeInteger(excludedCampaignId) || excludedCampaignId < 1)) throw new Error("Invalid campaign ID");
  return `LEAST(${base},
      COALESCE(CASE WHEN (p.sale_start IS NULL OR p.sale_start <= UTC_TIMESTAMP())
        AND (p.sale_end IS NULL OR p.sale_end > UTC_TIMESTAMP()) THEN p.sale_price END, ${base}),
      COALESCE((SELECT MIN(GREATEST(0, CASE WHEN sc.discount_type = 'percent'
        THEN ROUND(${base} * (1 - sc.discount_value / 100))
        ELSE ${base} - sc.discount_value END))
        FROM sale_campaigns sc WHERE sc.is_active = 1 AND sc.start_at <= UTC_TIMESTAMP() AND sc.end_at > UTC_TIMESTAMP()
        ${excludedCampaignId === undefined ? "" : `AND sc.id <> ${excludedCampaignId}`}
        AND EXISTS (SELECT 1 FROM sale_campaign_targets st WHERE st.campaign_id = sc.id AND
          ((st.target_type = 'product' AND st.target_id = p.id)
          OR (st.target_type = 'brand' AND st.target_id = p.brand_id)
          OR (st.target_type = 'category' AND (st.target_id = p.category_id OR EXISTS
            (SELECT 1 FROM product_categories pc_sale WHERE pc_sale.product_id = p.id AND pc_sale.category_id = st.target_id)))))), ${base}))`;
}
