import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { effectivePrice } from "../src/server/pricing.ts";

describe("sale pricing", () => {
  const now = new Date("2030-01-02T00:00:00Z");
  const start = new Date("2030-01-01T00:00:00Z");
  const end = new Date("2030-01-03T00:00:00Z");
  test("selects lowest active product or campaign price", () => {
    assert.equal(effectivePrice(1000, { price: 700, start, end }, [
      { type: "percent", value: 20, start, end, active: true },
      { type: "amount", value: 400, start, end, active: true },
    ], now), 600);
  });
  test("ignores future, expired and disabled discounts", () => {
    assert.equal(effectivePrice(1000, { price: 1, start: end, end: null }, [
      { type: "amount", value: 999, start, end: now, active: true },
      { type: "percent", value: 99, start, end, active: false },
    ], now), 1000);
    assert.equal(effectivePrice(1000, { price: 500, start: null, end: null }, [], now), 500);
  });
  test("clamps to zero and rounds percentage to dong", () => {
    assert.equal(effectivePrice(101, null, [{ type: "percent", value: 25, start, end, active: true }], now), 76);
    assert.equal(effectivePrice(100, null, [{ type: "amount", value: 500, start, end, active: true }], now), 0);
  });
});
