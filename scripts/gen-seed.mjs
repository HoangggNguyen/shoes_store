// Deterministic fake-data generator -> db/seed.sql
import { writeFileSync } from "node:fs";

let s = 20260101;
const rnd = () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = (arr) => arr[ri(0, arr.length - 1)];
const q = (v) => (v === null || v === undefined ? "NULL" : typeof v === "number" ? String(v) : "'" + String(v).replace(/\\/g, "\\\\").replace(/'/g, "''") + "'");
const slugify = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const ph = (text, n) => `/api/placeholder?text=${encodeURIComponent(text)}&n=${n}`;

const brands = ["Adidas", "Anta", "Asics", "Babolat", "Converse", "Fila", "Jogarbola", "Jordan", "Lacoste", "Le Coq Sportif", "Lining", "Newbalance", "Nike", "Puma", "Sketchers", "Victor", "Willson", "Mizuno"];
const categories = [["Chạy bộ", "running"], ["Tennis", "tennis"], ["Pickleball", "pickleball"], ["Bóng đá", "football"], ["Bóng rổ", "basketball"], ["Bóng chuyền", "volleyball"], ["Golf", "golf"], ["Đi hằng ngày", "everyday"], ["Gym/training", "training"], ["Cầu lông", "badminton"]];
const models = {
  Adidas: ["Ultraboost 1.0", "Samba OG", "Adizero Aruku", "Duramo SL", "Gazelle Indoor"],
  Nike: ["Pegasus 41", "Air Force 1", "Court Vision Low", "Metcon 9", "Dunk Low"],
  Jordan: ["Air Jordan 1 Low", "Jordan Max Aura", "Luka 3"],
  Newbalance: ["574 Classic", "Fresh Foam 1080", "480 Low"],
  Puma: ["Flyer Lite 3", "Suede XL", "Velocity Nitro"],
  Asics: ["Gel-Kayano 30", "Court FF 3", "Gel-1130"],
  Converse: ["Chuck 70 High", "Run Star Hike"],
  Fila: ["Disruptor II", "Ray Tracer"],
  Lacoste: ["Contest 120", "Court Slam"],
  Mizuno: ["Wave Rider 27", "Wave Momentum 3"],
  Victor: ["P9200", "A970 Ace"],
  Lining: ["Saga Pro", "Ultra Light"],
  Babolat: ["Jet Mach 3", "Propulse Fury"],
  Sketchers: ["Go Walk 6"],
  Anta: ["KT9", "C202 GT"],
};
const colors = [["Trắng", "Đen", "Xám"], ["Xanh rêu", "Đen"], ["Tím", "Xanh"], ["Trắng", "Bạc"], ["Đỏ", "Đen"], ["Be", "Nâu"]];
const conds = ["S", "A", "B", "C"];
const genders = ["men", "women", "unisex", "unisex", "kids"];

const out = ["SET NAMES utf8mb4;", "USE shoes_store;"];
const ins = (t, cols, rows) => rows.length && out.push(`INSERT INTO ${t} (${cols.join(",")}) VALUES\n` + rows.map((r) => "(" + r.map(q).join(",") + ")").join(",\n") + ";");

ins("brands", ["id", "name", "slug", "logo_url", "description"], brands.map((b, i) => [i + 1, b, slugify(b), null, `Thương hiệu ${b}`]));
ins("categories", ["id", "name", "slug"], categories.map((c, i) => [i + 1, c[0], c[1]]));
const sizeRows = [];
for (let eu = 36, i = 1; eu <= 46; eu += 0.5, i++) sizeRows.push([i, String(eu), eu, +(eu - 33.5).toFixed(1), +(22 + (eu - 35) * 0.667).toFixed(1), i]);
ins("sizes", ["id", "label", "eu", "us", "cm", "sort_order"], sizeRows);

const products = [], variants = [], images = [], pcats = [];
let vid = 1, iid = 1, authNo = 271300;
const now = Date.now();
const N = 60;
for (let i = 1; i <= N; i++) {
  const brandIdx = ri(0, brands.length - 1);
  const brand = brands[brandIdx];
  const model = pick(models[brand] ?? ["Classic Runner", "Street Low", "Pro Court"]);
  const name = `${brand} ${model}`;
  const slug = `${slugify(name)}-${i.toString(16).padStart(3, "0")}`;
  const catIdx = ri(1, categories.length);
  const isNew = rnd() < 0.5;
  const cond = isNew ? "NEW" : pick(conds);
  const price = ri(50, 450) * 10000;
  const orig = Math.round((price * (1.3 + rnd() * 1.2)) / 10000) * 10000;
  const created = new Date(now - i * 14 * 3600 * 1000).toISOString().slice(0, 19).replace("T", " ");
  const soldOut = i % 8 === 0;
  const palette = pick(colors);
  const code = `${pick(["IG", "JH", "FZ", "HQ", "DD"])}${ri(1000, 9999)}`;
  const desc = `### ${name} – ${code}\n\nĐôi giày dùng cho ${categories[catIdx - 1][0].toLowerCase()}, đã được kiểm tra kỹ trước khi đăng bán.\n\n**Ưu điểm**\n- Upper thoáng khí, nhẹ, giữ form tốt.\n- Đế êm, bám tốt trên nhiều bề mặt.\n\n**Nhược điểm**\n- Form hơi ôm với người bàn chân bè.\n\n**Lưu ý**\n- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.`;
  products.push([i, slug, name, brandIdx + 1, catIdx, code, `Luf-${authNo++}`, `Giày ${categories[catIdx - 1][0].toLowerCase()}`, desc, pick(genders), price, orig, cond, isNew ? "new100" : "used", 1, isNew ? 0 : ri(70, 95), created.slice(0, 10), ph(name, 1), i % 9 === 0 ? 1 : 0, i <= 12 ? 1 : 0, i % 7 === 0 ? 1 : 0, ri(0, 500), ri(0, 20), created]);
  pcats.push([i, catIdx]);
  if (catIdx !== 8 && rnd() < 0.4) pcats.push([i, 8]);
  const nSizes = ri(1, 4), start = ri(1, 18);
  for (const c of palette.slice(0, ri(1, palette.length))) {
    for (let k = 0; k < nSizes; k++) variants.push([vid++, i, start + k * 2, c, null, null, soldOut ? 0 : ri(0, 3), ph(name, 1)]);
    for (let n = 1; n <= 3; n++) images.push([iid++, i, c, ph(`${name} ${c}`, n), null, n]);
  }
  for (let n = 1; n <= 3; n++) images.push([iid++, i, null, ph(name, n), null, n]);
}
const seen = new Set();
const uniqVariants = variants.filter((v) => { const k = `${v[1]}|${v[2]}|${v[3]}`; if (seen.has(k) || v[2] > sizeRows.length) return false; seen.add(k); return true; });
ins("products", ["id", "slug", "name", "brand_id", "category_id", "product_code", "auth_id", "short_description", "description", "gender", "price", "original_price", "condition_code", "inventory_type", "is_authenticated", "total_auth_score", "verified_date", "thumbnail_url", "is_featured", "is_new_arrival", "is_best_seller", "view_count", "sold_count", "created_at"], products);
ins("product_categories", ["product_id", "category_id"], pcats);
ins("product_variants", ["id", "product_id", "size_id", "color", "sku", "price", "stock", "image_url"], uniqVariants);
ins("product_images", ["id", "product_id", "color", "url", "label", "sort_order"], images);
ins("banners", ["title", "image_url", "link_url", "position", "sort_order"], [["Giày mới", ph("Giày mới", 1), "/products?condition=NEW", "home_hero", 1], ["Giày pass", ph("Giày pass", 2), "/products?condition=used", "home_hero", 2]]);
ins("site_settings", ["id", "site_name", "hotline", "email", "address", "open_hours", "map_url", "facebook_url", "instagram_url", "tiktok_url", "footer_text", "shipping_policy", "return_policy"], [[1, "ShoesStore - Sneaker Authentic (demo)", "0900000000", "contact@shoesstore.example", "123 Đường Mẫu, Quận 1, TP. Hồ Chí Minh", "08h00 - 21h00", "https://maps.google.com", "https://facebook.com", "https://instagram.com", "https://tiktok.com", "© 2026 ShoesStore (demo). Dữ liệu chỉ để thử nghiệm.", "Giao hàng nội thành 2h. Toàn quốc 2-4 ngày, đồng kiểm khi nhận.", "Đổi trả miễn phí 3 ngày nếu phát hiện lỗi hoặc không đúng cam kết."]]);
ins("contact_messages", ["name", "phone", "email", "product_id", "message"], [["Nguyễn Văn A", "0911111111", "a@example.com", 1, "Cho mình hỏi còn size 42 không?"], ["Trần Thị B", "0922222222", null, null, "Shop có nhận ký gửi giày không?"], ["Lê C", null, "c@example.com", 5, "Mình muốn xem thêm ảnh thực tế."]]);

writeFileSync(new URL("../db/seed.sql", import.meta.url), out.join("\n\n") + "\n");
console.log(`seed.sql: ${products.length} products, ${uniqVariants.length} variants, ${images.length} images`);
