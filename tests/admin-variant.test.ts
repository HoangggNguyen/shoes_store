import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { adminVariantSchema } from "../src/server/query.ts";

describe("admin variant input", () => {
  test("accepts zero price and stock", () => {
    const result = adminVariantSchema.parse({ size_id: 1, color: "Trắng", price: 0, stock: 0 });
    assert.equal(result.price, 0);
    assert.equal(result.stock, 0);
  });

  test("rejects fractional price, invalid size, blank color and negative stock", () => {
    for (const data of [
      { size_id: 1, color: "Đen", price: 1.5, stock: 1 },
      { size_id: 0, color: "Đen", stock: 1 },
      { size_id: 1, color: " ", stock: 1 },
      { size_id: 1, color: "Đen", stock: -1 },
    ]) assert.equal(adminVariantSchema.safeParse(data).success, false);
  });

  test("accepts a locally uploaded image URL", () => {
    assert.equal(adminVariantSchema.safeParse({
      size_id: 1, color: "Đen", stock: 1, image_url: "/uploads/00000000-0000-4000-8000-000000000001.webp",
    }).success, true);
  });
});
