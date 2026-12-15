import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { formatOrderCode, isVnPhone, nextOrderSeq, normalizePhone, orderCodePrefix } from "../src/server/orderUtils.ts";
import { createRateLimiter } from "../src/server/rateLimit.ts";

describe("order utils", () => {
  test("normalizes and validates Vietnamese phones", () => {
    assert.equal(normalizePhone("+84 912.345.678"), "0912345678");
    assert.equal(normalizePhone("84912345678"), "0912345678");
    assert.equal(isVnPhone("0912345678"), true);
    assert.equal(isVnPhone("0212345678"), false);
    assert.equal(isVnPhone("091234567"), false);
  });
  test("order code uses Vietnam day and 4-digit sequence", () => {
    const d = new Date("2026-12-13T18:00:00Z"); // 01:00 on the 14th in Vietnam
    assert.equal(orderCodePrefix(d), "SS-20261214-");
    assert.equal(formatOrderCode(d, 7), "SS-20261214-0007");
    assert.equal(nextOrderSeq(null), 1);
    assert.equal(nextOrderSeq("SS-20261214-0009"), 10);
  });
});

describe("rate limiter", () => {
  test("blocks after max and resets after the window", () => {
    const l = createRateLimiter(2, 1000);
    assert.equal(l.take("a", 0), true);
    assert.equal(l.take("a", 1), true);
    assert.equal(l.take("a", 2), false);
    assert.equal(l.take("b", 2), true);
    assert.equal(l.take("a", 1000), true);
  });
});
