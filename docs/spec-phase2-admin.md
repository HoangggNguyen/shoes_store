# Spec Phase 2: Admin, Giỏ hàng, Đặt hàng (DRAFT để bàn luận)

Mục có dấu **[?]** là điểm cần bạn quyết định. Giá trị ghi sau "Mặc định" là đề xuất của tôi.

## 0. Quyết định đã chốt
- Chỉ 1 vai trò `admin` (bỏ `staff`, giữ cột `role` để mở rộng sau).
- Sale-off: **cả giá giảm theo sản phẩm và chiến dịch sale** nhiều sản phẩm (xem 3.1, ưu tiên: giá giảm riêng của sản phẩm thắng chiến dịch nếu giá thấp hơn; nếu nhiều chiến dịch trùng thì lấy giá thấp nhất).
- Báo đơn: **chỉ trong dashboard admin** (badge, polling 30s, danh sách đơn mới). Email/Telegram để giai đoạn sau; bảng `notifications` vẫn thiết kế sẵn kênh.
- Checkout: form đặt hàng (COD / nhận tại shop) + nút liên hệ.
- Ảnh: đĩa cục bộ `public/uploads/` sau interface `ImageStorage`.
- Có tra cứu đơn bằng mã + SĐT.
- Các mục **[?]** còn lại (cart lưu DB, session DB hay JWT) dùng giá trị mặc định.

## 1. Mục tiêu
1. Trang quản trị (`/admin`) để quản lý sản phẩm, sale-off, hình ảnh, banner, cài đặt site, đơn hàng, tin nhắn liên hệ.
2. Khách thêm sản phẩm vào giỏ hàng.
3. Thay bước thanh toán bằng **Đặt hàng (không thanh toán online)** hoặc **Liên hệ shop**. Đơn mới báo về admin.

Ngoài phạm vi: cổng thanh toán, vận chuyển tự động, tài khoản khách, yêu thích, đa ngôn ngữ, đa kho.

## 2. Vai trò & xác thực
- Một vai trò `admin` toàn quyền (có thể tạo thêm tài khoản admin khác).
- Đăng nhập email + mật khẩu (băm bcrypt), session cookie httpOnly + SameSite=Lax, hết hạn 7 ngày, giới hạn 5 lần sai/15 phút/IP.
- Bảo vệ bằng `middleware` cho `/admin/*` và `/api/admin/*`; mọi API admin kiểm tra quyền phía server; có CSRF token cho thao tác ghi.
- Tài khoản admin đầu tiên tạo bằng script seed (`npm run admin:create`), không có trang đăng ký công khai.
- Khách **không cần tài khoản**.

## 3. Admin: chức năng
| Module | Chức năng |
|---|---|
| Dashboard | Đơn mới/chờ xử lý, doanh thu theo ngày/tuần (đơn hoàn tất), sản phẩm sắp hết hàng, liên hệ chưa đọc |
| Sản phẩm | Danh sách (tìm, lọc, phân trang), thêm/sửa/xóa mềm, bật/tắt hiển thị, đánh dấu mới về/nổi bật; quản lý biến thể (size, màu, giá, tồn kho); mô tả markdown có preview |
| Hình ảnh | Upload nhiều ảnh, kéo thả sắp xếp, chọn ảnh đại diện, gán ảnh theo màu, xóa. JPG/PNG/WebP ≤ 5MB, tự resize (sharp) + sinh WebP |
| Sale-off | Xem 4.2 |
| Thương hiệu / Loại giày | CRUD |
| Banner | CRUD, thứ tự, bật/tắt, thời gian hiển thị |
| Cài đặt site | Tên, hotline, email, địa chỉ, giờ mở cửa, chính sách, mạng xã hội, **kênh nhận thông báo đơn** |
| Đơn hàng | Danh sách, lọc theo trạng thái/ngày, chi tiết, đổi trạng thái, ghi chú nội bộ, in đơn |
| Liên hệ | Danh sách tin nhắn, đánh dấu đã đọc/đã xử lý |
| Nhân viên | (chỉ admin) CRUD tài khoản, khóa/mở |

### 3.1 Sale-off
Hai tầng, bắt đầu từ tầng 1: **[?]**
1. **Giá giảm trực tiếp theo sản phẩm**: đặt `sale_price` + (tùy chọn) khoảng thời gian `sale_start/sale_end`. Giá hiển thị = `sale_price` nếu đang trong hạn, ngược lại giá gốc. Thẻ sản phẩm hiện giá gạch + nhãn `-X%`.
2. **Chiến dịch sale**: tên, loại giảm (% hoặc số tiền), thời gian bắt đầu/kết thúc, bật/tắt; áp theo danh sách sản phẩm, thương hiệu hoặc loại giày. Bảng `sale_campaigns` + `sale_campaign_targets(campaign_id, target_type, target_id)`. Giá hiệu lực tính ở server trong một hàm duy nhất `effectivePrice()` dùng cho listing, chi tiết, giỏ, đơn. Admin xem trước danh sách sản phẩm bị ảnh hưởng và giá sau giảm trước khi lưu.
Giá trong giỏ/đơn luôn **chốt tại thời điểm thêm đơn** (snapshot), không đổi theo sale sau đó.

## 4. Giỏ hàng
- Giỏ lưu ở DB, định danh bằng cookie `cart_token` (UUID, httpOnly, 30 ngày); không cần đăng nhập. **[?]** Mặc định: DB (không phải localStorage) để admin có thể thống kê giỏ bỏ dở sau này.
- Thêm vào giỏ ở trang chi tiết: bắt buộc chọn màu + size, số lượng ≤ tồn kho. Nút "Thêm vào giỏ" thêm thật; "MUA NGAY" thêm rồi chuyển tới `/checkout`.
- Trang `/cart`: đổi số lượng, xóa dòng, tổng tiền; cảnh báo nếu giá đổi/hết hàng kể từ lúc thêm. Header có icon giỏ + số lượng.
- Không giữ chỗ tồn kho khi ở trong giỏ; kiểm tra lại khi đặt hàng.

## 5. Đặt hàng / Liên hệ (thay thanh toán)
Từ `/cart` có 2 lựa chọn: **[?]**
- **Đặt hàng** (`/checkout`): form họ tên*, SĐT*, email, địa chỉ*, ghi chú, hình thức nhận (giao tận nơi COD / nhận tại shop). Hiển thị rõ "Chưa thanh toán online, shop sẽ gọi xác nhận". Tạo đơn trạng thái `new`, trả mã đơn (vd `SS-20261213-0001`) ở trang `/order/success`.
- **Liên hệ shop**: nút dẫn tới `/contact?cart=1` với nội dung giỏ được điền sẵn (hoặc link Zalo/Messenger nếu cấu hình).
- Chống spam: honeypot + rate limit theo IP; validate SĐT Việt Nam.
- Khách tra cứu đơn: `/order/lookup` bằng mã đơn + SĐT (chỉ xem). **[?]** Mặc định: có, nhẹ.

### 5.1 Vòng đời đơn
`new` → `confirmed` → `shipping` → `completed`; nhánh `cancelled` (từ new/confirmed/shipping).
- Trừ tồn kho khi chuyển sang `confirmed`; hoàn lại nếu hủy sau đó. Nếu tồn không đủ lúc xác nhận, admin nhận cảnh báo và không xác nhận được.
- Mỗi lần đổi trạng thái ghi lịch sử (ai, lúc nào, ghi chú).

### 5.2 Báo đơn về admin
- Badge số đơn mới trên menu admin, danh sách "đơn mới" ở dashboard, trang đơn tự làm mới (polling 30s), đơn chưa xem được in đậm.
- Email/Telegram/Zalo: ngoài phạm vi phase này.

## 6. Thay đổi dữ liệu (dự kiến)
Bảng mới:
- `admin_users(id, email, password_hash, name, role, is_active, last_login_at, created_at)`
- `admin_sessions` (hoặc JWT stateless) **[?]**
- `carts(id, token, created_at, updated_at)`, `cart_items(id, cart_id, variant_id, quantity, unit_price_snapshot)`
- `orders(id, code, customer_name, phone, email, address, note, delivery_method, status, subtotal, total, created_at)`
- `order_items(id, order_id, product_id, variant_id, product_name, size, color, unit_price, quantity)` (snapshot tên/giá)
- `order_status_history(id, order_id, from_status, to_status, admin_user_id, note, created_at)`
- `notifications(id, type, order_id, channel, status, error, created_at)`
- `audit_logs(id, admin_user_id, action, entity, entity_id, created_at)`

Sửa bảng:
- `products`: thêm `sale_price`, `sale_start`, `sale_end`, `is_active`, `deleted_at`, `is_featured`.
- `contact_messages`: thêm `status`, `read_at`.
- `product_images`: thêm `sort_order` nếu chưa có.

## 7. API (tóm tắt)
- Công khai: `GET/POST/PATCH/DELETE /api/cart...`, `POST /api/orders`, `GET /api/orders/lookup`.
- Admin (`/api/admin/*`): `auth/login|logout|me`, `products` (+ `/variants`, `/images`), `brands`, `categories`, `banners`, `settings`, `orders` (+ `/status`), `contacts`, `users`, `dashboard`, `uploads`.
- Sẽ viết thành OpenAPI (`docs/openapi-admin.yaml`) ở bước tiếp theo.

## 8. Lưu trữ ảnh **[?]**
Mặc định: lưu đĩa cục bộ `public/uploads/` (đơn giản cho dev/VPS). Nếu deploy serverless/nhiều instance thì đổi sang S3/Cloudinary: tôi sẽ bọc sau interface `ImageStorage` để đổi không sửa nơi dùng.

## 9. Phi chức năng
- Bảo mật: kiểm tra MIME thật khi upload, tên file random, tham số hóa SQL (đang dùng), escape markdown (react-markdown không cho HTML thô), audit log thao tác admin.
- Giao dịch DB khi tạo đơn/đổi tồn kho; khóa dòng (`SELECT ... FOR UPDATE`) khi trừ tồn.
- Giao diện admin dùng lại design token hiện có, responsive, tiếng Việt.
- Test: unit (tính giá sale, chuyển trạng thái, trừ tồn), API (auth, quyền, tạo đơn), e2e luồng giỏ → đặt hàng → admin thấy đơn.

## 10. Kế hoạch chia task (dự kiến)
1. Schema + migration + seed admin
2. Auth admin + middleware + layout admin
3. CRUD sản phẩm/biến thể/giá sale
4. Upload & quản lý ảnh
5. Brand/Category/Banner/Settings
6. Giỏ hàng (API + UI)
7. Đặt hàng + trang success/lookup
8. Quản lý đơn + lịch sử trạng thái + tồn kho
9. Thông báo (badge, email, Telegram)
10. Dashboard, contact inbox, nhân viên
11. Test + QA + tài liệu

## 11. Tiến độ thực hiện (người thực hiện: trinv)

Ngày cập nhật: 15/12/2026. Trạng thái "Đã code" nghĩa là code đã viết, `tsc --noEmit` không lỗi và unit test pass (47/47, chạy bằng `tsx`). Chưa smoke test bằng curl hoặc trình duyệt, nên chưa tick trong `phase2-checklist.md`.

| Hạng mục | Checklist | Trạng thái | Ghi chú |
|---|---|---|---|
| Giỏ hàng API + UI | C1, C2 | Đã code | `/api/cart`, `/cart`, icon giỏ ở header, giá lấy từ server. |
| Đặt hàng, thành công, tra cứu | C3, C4, C5 | Đã code | `/checkout`, `POST /api/orders` (transaction, honeypot, rate limit), `/order/success`, `/order/lookup`. |
| Quản lý đơn admin | C6, C7 | Đã code | `/admin/orders`, `/admin/orders/[id]`. Đổi trạng thái theo vòng đời, trừ tồn khi `confirmed` (FOR UPDATE), hoàn tồn khi hủy sau đó, lịch sử, ghi chú nội bộ, in đơn. |
| Badge đơn mới, polling 30s | C8 | Đã code | Badge ở sidebar, danh sách đơn tự làm mới, đơn chưa xem in đậm. |
| Dashboard | C9 | Đã code | Đơn mới/đang xử lý, doanh thu 14 ngày (đơn hoàn tất), sản phẩm sắp hết (tồn ≤ 3), liên hệ chưa đọc. |
| Inbox liên hệ | C10 | Đã code | `/admin/contacts`: lọc, đánh dấu đã đọc/đã xử lý. |
| Nút Zalo gửi đơn | Hạng mục 22 | Đã code | Trang thành công sao chép nội dung đơn rồi mở Zalo của shop. Số Zalo cấu hình ở Cài đặt. Khách phải tự bấm gửi. Không dùng Zalo OA/ZNS. |
| Giới hạn 6–12 ảnh | Hạng mục 23 | Đã code | Tối đa 12 ảnh (khóa dòng sản phẩm khi thêm). Sản phẩm cần tối thiểu 6 ảnh mới được bật hiển thị; sản phẩm mới tạo ở trạng thái ẩn. Nén ảnh đã có sẵn (sharp). |
| Trang `/admin/users` | Tùy chọn | Đã code | Thêm, khóa/mở, đặt lại mật khẩu. Không tự khóa mình, luôn còn ít nhất 1 admin hoạt động. |
| Unit test | C11 | Một phần | Có test chuyển trạng thái, tính delta tồn kho, mã đơn, rate limiter, giới hạn ảnh, quy tắc tài khoản admin, nội dung Zalo. Chưa có test chạy trên DB thật cho trừ/hoàn tồn. |

Thay đổi dữ liệu thêm: migration `db/migrations/004_orders_zalo.sql` (cột `orders.admin_note`, `site_settings.zalo_phone`), đã áp vào DB đang chạy và cập nhật `db/schema.sql`.

### Còn lại
- Smoke test API (giỏ → đặt hàng → admin xác nhận → kiểm tra tồn kho) và kiểm tra giao diện trên trình duyệt (Q2, Q3).
- B8: `effectivePrice()` (TypeScript) và `effectivePriceSql` chưa có test chứng minh cho cùng kết quả.
- Trong DB hiện tại, 60 sản phẩm đều có từ 6 đến 9 ảnh, nên việc bật hiển thị không bị chặn. Cần kiểm tra lại khi nhập sản phẩm mới.
- `npm test` lỗi trên Node 20 vì cờ `--experimental-strip-types` (cần Node ≥ 22.6). Cần nâng Node hoặc đổi script sang `tsx`.
- `docs/openapi-admin.yaml`, README, cập nhật `phase2-checklist.md` và các file CSV (`hang-muc.csv`, `danh-sach-trang.csv`).
- Triển khai VPS.

### Thay đổi phạm vi (khách xác nhận, người thực hiện: trinv)

Ba trang quản trị sau đã bị **bỏ khỏi phạm vi** và code đã được xóa:
- Tổng quan (Dashboard) `/admin`. Truy cập `/admin` giờ chuyển sang `/admin/products`. Sau đăng nhập cũng vào thẳng `/admin/products`.
- Chiến dịch giảm giá `/admin/campaigns` (trang, API, `campaignSchema`).
- Quản lý đơn hàng `/admin/orders` (danh sách, chi tiết, đổi trạng thái, trừ/hoàn tồn kho, ghi chú nội bộ, in đơn, badge đơn mới).

Hệ quả cần lưu ý:
- Giỏ hàng, đặt hàng, tra cứu đơn và nút Zalo phía khách vẫn còn. Đơn khách đặt được lưu vào bảng `orders` nhưng **admin hiện không có màn hình để xem hay xử lý đơn**. Cần chốt cách shop nhận đơn (Zalo/điện thoại) hoặc bỏ luôn giỏ hàng và đặt hàng.
- Các bảng `sale_campaigns`, `sale_campaign_targets` vẫn còn trong DB, và `effectivePriceSql` vẫn tính theo chiến dịch nếu có dữ liệu. Giá sale theo từng sản phẩm vẫn dùng được.
- Các mục C6–C9, C11 (phần đơn hàng) và B7 trong `phase2-checklist.md` không còn áp dụng.
- Vẫn giữ: inbox liên hệ, `/admin/users`, giới hạn 6–12 ảnh, nút Zalo.
