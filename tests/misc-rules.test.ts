import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { canAddImage, canPublish, canRemoveImage } from "../src/server/imageLimits.ts";
import { buildZaloMessage, zaloLink } from "../src/lib/zaloMessage.ts";
import { checkDeactivate } from "../src/server/adminUsers.ts";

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
