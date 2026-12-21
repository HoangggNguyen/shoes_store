import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { buildUploadUrl, candidateName, parseUploadUrl, sanitizeFileName, uploadFolder } from "../src/server/storage/uploadPath.ts";
import { adminImageSchema } from "../src/server/query.ts";

const ID = "3f9c2a1e-7b4d-4c8a-9e21-5d6f0a8b1c33";

describe("upload paths", () => {
  test("keeps the original name, made safe", () => {
    assert.equal(sanitizeFileName("Giày Nike Đỏ (2).JPG"), "giay-nike-do-2");
    assert.equal(sanitizeFileName("IMG_0001.jpeg"), "img_0001");
    assert.equal(sanitizeFileName("../../etc/passwd"), "etc-passwd");
    assert.equal(sanitizeFileName("???.png"), "anh");
    assert.ok(sanitizeFileName("a".repeat(300) + ".jpg").length <= 80);
  });
  test("folder is year/month/day/HHmmss in Vietnam time", () => {
    assert.deepEqual(uploadFolder(new Date("2026-12-21T07:30:05Z")), { year: "2026", month: "12", day: "21", time: "143005" });
    // 31 Dec 20:00:09 UTC is already 1 Jan 03:00:09 in Vietnam
    assert.deepEqual(uploadFolder(new Date("2026-12-31T20:00:09Z")), { year: "2027", month: "01", day: "01", time: "030009" });
    assert.equal(buildUploadUrl(new Date("2026-12-21T07:30:05Z"), "giay-nike", "webp"), "/uploads/2026/12/21/143005/giay-nike.webp");
  });
  test("same name in the same second gets a numbered suffix", () => {
    assert.equal(candidateName("giay", 0), "giay");
    assert.equal(candidateName("giay", 2), "giay-2");
  });
  test("parses current and older URLs", () => {
    assert.deepEqual(parseUploadUrl("/uploads/2026/12/21/143005/giay-nike.webp"), { segments: ["2026", "12", "21", "143005", "giay-nike.webp"], ext: "webp" });
    assert.deepEqual(parseUploadUrl(`/uploads/2026/12/${ID}.webp`), { segments: ["2026", "12", `${ID}.webp`], ext: "webp" });
    assert.deepEqual(parseUploadUrl(`/uploads/${ID}.jpg`), { segments: [`${ID}.jpg`], ext: "jpg" });
  });
  test("rejects traversal and malformed paths", () => {
    for (const bad of [
      "/uploads/2026/12/21/143005/../x.webp", "/uploads/2026/12/21/143005/.hidden.webp", "/uploads/2026/13/21/143005/a.webp",
      "/uploads/2026/12/32/143005/a.webp", "/uploads/2026/12/21/246000/a.webp", "/uploads/2026/12/21/143005/A.webp",
      "/uploads/2026/12/21/143005/a.gif", "/uploads/2026/12/21/a.webp", "/uploads/giay.webp",
    ]) assert.equal(parseUploadUrl(bad), null, bad);
  });
  test("image schema accepts all layouts", () => {
    assert.equal(adminImageSchema.safeParse({ url: "/uploads/2026/12/21/143005/giay-nike.webp" }).success, true);
    assert.equal(adminImageSchema.safeParse({ url: `/uploads/${ID}.webp` }).success, true);
    assert.equal(adminImageSchema.safeParse({ url: "/uploads/2026/12/21/143005/../../x.webp" }).success, false);
  });
});
