import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { adminProductSchema } from "../src/server/query.ts";
import { generateSlug } from "../src/server/slug.ts";

describe("admin product input", () => {
  const product = { name: "Giày mới", brand_id: 1, category_id: 2, price: 1000 };

  test("preserves active and authenticated defaults", () => {
    const parsed = adminProductSchema.parse(product);
    assert.equal(parsed.is_active, true);
    assert.equal(parsed.is_authenticated, true);
  });

  test("rejects fractional and negative prices", () => {
    assert.equal(adminProductSchema.safeParse({ ...product, price: -1 }).success, false);
    assert.equal(adminProductSchema.safeParse({ ...product, price: 1.5 }).success, false);
  });

  test("validates and clears scheduled sale fields", () => {
    assert.equal(adminProductSchema.safeParse({ ...product, sale_price: 1001 }).success, false);
    assert.equal(adminProductSchema.safeParse({ ...product, sale_price: -1 }).success, false);
    assert.equal(adminProductSchema.safeParse({ ...product, sale_start: "2030-01-02T00:00:00.000Z", sale_end: "2030-01-01T00:00:00.000Z" }).success, false);
    const parsed = adminProductSchema.parse({ ...product, sale_price: "", sale_start: "", sale_end: "" });
    assert.equal(parsed.sale_price, null);
    assert.equal(parsed.sale_start, null);
    assert.equal(parsed.sale_end, null);
  });

  test("generates meaningful slugs for Vietnamese names", () => {
    assert.equal(generateSlug("Giày Đỏ"), "giay-do");
  });
});
