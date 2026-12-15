import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { allowedNext, canTransition, ORDER_STATUSES, stockDeltas, stockEffect } from "../src/server/orderState.ts";
import { canAddImage, canPublish, canRemoveImage } from "../src/server/imageLimits.ts";
import { buildZaloMessage, zaloLink } from "../src/lib/zaloMessage.ts";
import { checkDeactivate } from "../src/server/adminUsers.ts";

describe("order lifecycle", () => {
  test("allows only the forward path and cancellation", () => {
    assert.deepEqual(allowedNext("new"), ["confirmed", "cancelled"]);
    assert.equal(canTransition("confirmed", "shipping"), true);
    assert.equal(canTransition("shipping", "completed"), true);
    assert.equal(canTransition("shipping", "cancelled"), true);
  });
  test("rejects skipping, going back and leaving final states", () => {
    assert.equal(canTransition("new", "shipping"), false);
    assert.equal(canTransition("new", "completed"), false);
    assert.equal(canTransition("confirmed", "new"), false);
    for (const to of ORDER_STATUSES) {
      assert.equal(canTransition("completed", to), false);
      assert.equal(canTransition("cancelled", to), false);
      assert.equal(canTransition("new", "new"), false);
    }
  });
});

describe("stock effects", () => {
  test("deducts on confirm, restores on cancel after confirm only", () => {
    assert.equal(stockEffect("new", "confirmed"), "deduct");
    assert.equal(stockEffect("new", "cancelled"), "none");
    assert.equal(stockEffect("confirmed", "cancelled"), "restore");
    assert.equal(stockEffect("shipping", "cancelled"), "restore");
    assert.equal(stockEffect("confirmed", "shipping"), "none");
    assert.equal(stockEffect("shipping", "completed"), "none");
  });
  test("builds signed deltas, merges duplicates, orders by variant id", () => {
    const items = [{ variantId: 9, quantity: 1 }, { variantId: 3, quantity: 2 }, { variantId: 9, quantity: 2 }];
    assert.deepEqual(stockDeltas("deduct", items), [{ variantId: 3, delta: -2 }, { variantId: 9, delta: -3 }]);
    assert.deepEqual(stockDeltas("restore", items), [{ variantId: 3, delta: 2 }, { variantId: 9, delta: 3 }]);
    assert.deepEqual(stockDeltas("none", items), []);
  });
});

describe("image limits", () => {
  test("caps at 12 images and requires 6 to publish", () => {
    assert.equal(canAddImage(11), true);
    assert.equal(canAddImage(12), false);
    assert.equal(canPublish(5), false);
    assert.equal(canPublish(6), true);
  });
  test("blocks removal that drops a published product below 6", () => {
    assert.equal(canRemoveImage(6, true), false);
    assert.equal(canRemoveImage(7, true), true);
    assert.equal(canRemoveImage(6, false), true);
  });
});

describe("admin account rules", () => {
  test("cannot lock yourself or the last active admin", () => {
    assert.ok(checkDeactivate({ actingId: 1, targetId: 1, targetIsActive: true, activeCount: 3 }));
    assert.ok(checkDeactivate({ actingId: 1, targetId: 2, targetIsActive: true, activeCount: 1 }));
    assert.equal(checkDeactivate({ actingId: 1, targetId: 2, targetIsActive: true, activeCount: 2 }), null);
    assert.equal(checkDeactivate({ actingId: 1, targetId: 2, targetIsActive: false, activeCount: 1 }), null);
  });
});

describe("zalo message", () => {
  const order = { code: "SS-20261215-0001", customerName: "An", phone: "0912345678", deliveryMethod: "delivery" as const, address: "1 Lê Lợi", note: null, total: 2000000,
    items: [{ name: "Nike Air", size: "42", color: "Đen", unitPrice: 1000000, quantity: 2 }] };
  test("includes code, items, customer and total", () => {
    const m = buildZaloMessage(order);
    for (const s of ["SS-20261215-0001", "Nike Air", "size 42", "Đen", "0912345678", "1 Lê Lợi"]) assert.ok(m.includes(s), s);
  });
  test("builds a link only for a plausible number", () => {
    assert.equal(zaloLink("0912 345 678"), "https://zalo.me/0912345678");
    assert.equal(zaloLink("abc"), null);
  });
});
