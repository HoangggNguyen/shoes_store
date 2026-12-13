# Spec: LuffyPass-style shoe store (layout clone)

Legend: [observed] seen on live site, [inferred] designed by us. contract_version 1.

## Pages
| Route | Content | API | Tag |
|---|---|---|---|
| `/` | Header; hero banner + CTA "Xem kho giày"; 4 trust cards (kiểm định 9 tiêu chí, vận chuyển, đổi trả 3 ngày, xác nhận đơn); brand grid (links `/products?brand=<slug>`); "Nổi bật" product grid with chips (Tất cả, Hàng mới về, Giày Pass HOT, Giày mới 100%, Giày Used, Dưới 1,5 triệu); "Tại sao chọn..." section; footer | `getHome`, `getSiteSettings` | observed |
| `/products` | H1 "Tất Cả Kho Giày", "N đôi trong kho"; sort select; toggle "Ẩn/Hiện bộ lọc"; filter panel (search, brand, category, size, condition, price from/to, sort, gender, Reset/Apply); 24-item grid with pagination; URL query is the state (`inventory=all|new100|used`, `brand`, `condition`, ...) | `listProducts`, `getFilters` | observed |
| `/products/[slug]` | Gallery (prev/next, thumbnails per color); title; condition + auth info ("Thông tin kiểm định": authId, productCode, verifiedDate); color picker; size picker with cm; price + original price; sold-out state; quantity; buttons MUA NGAY / Thêm vào giỏ; description (markdown, "Xem thêm"); "Có thể bạn sẽ thích" | `getProduct`, `getRelatedProducts` | observed |
| `/contact` | Hotline, email, address, hours, map link, social links + contact form (name, phone, email, message, optional product) | `getSiteSettings`, `createContactMessage` | inferred (live site has no /contact; info taken from footer) |

Shared: header (logo, dark-mode toggle, nav), footer, floating support button linking to `/contact`.

## Scope decisions
- Cart, checkout, favorites, login, "Pass giày" and "Tra cứu Auth" are out of scope. Buttons MUA NGAY / Thêm vào giỏ / Yêu thích are rendered; MUA NGAY and Thêm vào giỏ navigate to `/contact?product=<slug>` [inferred].
- Public pages only; no authenticated area. robots.txt disallows /cart, /checkout, /orders, /payment: respected.

## Behavior rules
- `inventoryType=all` returns active products regardless of stock; sold-out items (SUM(stock)=0) are shown flagged "Hết hàng" [observed on detail page].
- `condition=used` = all condition codes except NEW; `condition=NEW` = new100 [observed footer links].
- Sort: newest (created_at desc), price_asc, price_desc, auth_score (total_auth_score desc) [observed].
- Chip "Dưới 1,5 triệu" = `maxPrice=1500000`; "Hàng mới về" = isNewArrival; "Giày Pass HOT" = isFeatured [inferred].
- Money is integer VND, formatted `1.480.000 ₫`.
- Pagination `page`/`limit` (default 24, max 60) [observed].

## Replaced assets
Logo, product photos, banners, brand logos and copy are placeholders / original seed text. Nothing copied from the live site except structure and field names.

## Known gaps
- Backend validation rules and rate limits are not observable [inferred].
- Sort "auth_score" has little effect on seed data (scores mostly 0 on live site).
