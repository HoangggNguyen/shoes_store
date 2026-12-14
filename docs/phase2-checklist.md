# Phase 2 – Checklist nghiệm thu

Người làm: agent worker (model rẻ). Người review/tick: agent review. Chỉ review tick `[x]` sau khi tự chạy/kiểm tra.
Spec: docs/spec-phase2-admin.md. Quy ước code hiện có: src/server (db.ts, query.ts, repositories.ts, catalogService.ts, http.ts), route handlers trong src/app/api, mysql2 thuần + zod, CSS ở src/app/globals.css. DB: docker container `shoes-store-db`, schema `shoes_store`.

## Wave A – Schema, Auth, khung Admin (T-101..T-103)
- [x] A1 `db/migrations/002_phase2.sql` idempotent (chạy 2 lần không lỗi), có đủ bảng/cột ở spec mục 6 + sale_campaigns, sale_campaign_targets
- [x] A2 `db/schema.sql` cập nhật khớp migration (DB mới tạo từ đầu vẫn chạy được); script `npm run db:migrate` áp migration vào DB đang chạy
- [x] A3 `npm run admin:create -- <email> <password>` tạo admin (bcrypt), chạy lại không nhân đôi
- [x] A4 POST /api/admin/auth/login đúng/sai mật khẩu (200 + cookie httpOnly / 401), rate limit 5 lần sai, logout, GET /api/admin/auth/me
- [x] A5 middleware chặn `/admin/*` (trừ /admin/login) và `/api/admin/*` khi chưa đăng nhập (redirect / 401)
- [x] A6 CSRF cho thao tác ghi admin (header token hoặc kiểm tra Origin) – request thiếu bị 403
- [x] A7 Layout admin: sidebar (Dashboard, Sản phẩm, Chiến dịch sale, Đơn hàng, Liên hệ, Banner, Thương hiệu/Loại, Cài đặt), badge đơn mới, nút đăng xuất; trang /admin/login
- [x] A8 Site công khai không bị ảnh hưởng (/, /products, /products/[slug], /contact vẫn 200)

## Wave B – Catalog admin (T-104..T-107)
- [x] B1 CRUD sản phẩm admin (list có tìm/lọc/phân trang, tạo, sửa, xóa mềm, bật/tắt is_active, is_featured, is_new_arrival); sản phẩm ẩn/xóa không hiện ở site công khai
- [x] B2 CRUD biến thể (size, màu, giá, tồn kho) trong trang sửa sản phẩm; validate zod
- [x] B3 Upload ảnh: kiểm MIME thật (magic bytes), ≤5MB, tên random, lưu `public/uploads/`, qua interface `ImageStorage`; từ chối file không hợp lệ (400)
- [x] B4 Quản lý ảnh: sắp xếp, chọn ảnh đại diện, gán theo màu, xóa (xóa cả file)
- [x] B5 CRUD Thương hiệu, Loại giày, Banner (thứ tự, bật/tắt, thời gian); cài đặt site (sửa -> footer/contact công khai đổi theo)
- [x] B6 Sale theo sản phẩm (sale_price + sale_start/sale_end)
- [x] B7 Chiến dịch sale: CRUD, target theo sản phẩm/thương hiệu/loại giày, thời gian, bật/tắt, xem trước sản phẩm bị ảnh hưởng
- [ ] B8 Hàm duy nhất `effectivePrice()` (src/server/pricing.ts) dùng cho listing, chi tiết, giỏ, đơn; quy tắc: lấy giá thấp nhất trong hạn; có unit test (hết hạn, chưa bắt đầu, trùng chiến dịch, giảm % và số tiền, không âm)
- [x] B9 Site công khai hiển thị giá sale + nhãn -X%; lọc/sắp xếp theo giá dùng giá hiệu lực

B8 chưa nghiệm thu: giỏ và đơn thuộc Wave C chưa tồn tại để tích hợp; catalog hiện dùng biểu thức SQL tương đương để lọc/sắp xếp trước phân trang, chưa dùng duy nhất hàm TypeScript. Cần thống nhất nguồn tính giá và kiểm thử lại khi thực hiện Wave C.

## Wave C – Giỏ hàng, Đặt hàng, Quản lý đơn (T-108..T-111)
- [ ] C1 API giỏ: GET/POST/PATCH/DELETE /api/cart, cookie `cart_token` httpOnly; kiểm tồn kho; giá lấy từ effectivePrice ở server (không tin client)
- [ ] C2 UI: nút "Thêm vào giỏ" thật (bắt buộc chọn size/màu), "MUA NGAY" thêm rồi sang /checkout; icon giỏ + số lượng ở header; trang /cart (đổi SL, xóa, tổng, cảnh báo hết hàng/đổi giá)
- [ ] C3 /checkout form (tên*, SĐT VN*, email, địa chỉ*, ghi chú, giao tận nơi COD/nhận tại shop), ghi rõ "chưa thanh toán online"; nút "Liên hệ shop" sang /contact có điền sẵn nội dung giỏ
- [ ] C4 POST /api/orders trong 1 transaction: validate, kiểm tồn, snapshot tên/size/màu/giá, mã đơn `SS-YYYYMMDD-NNNN` không trùng, xóa giỏ; honeypot + rate limit
- [ ] C5 /order/success (hiện mã đơn) và /order/lookup (mã + SĐT; sai thì không lộ đơn người khác)
- [ ] C6 Admin đơn hàng: list (lọc trạng thái/ngày), chi tiết, đổi trạng thái theo vòng đời `new→confirmed→shipping→completed`, hủy; chặn chuyển trạng thái sai (400)
- [ ] C7 Trừ tồn khi `confirmed` (transaction + FOR UPDATE), hoàn tồn khi hủy sau confirmed, không đủ tồn -> từ chối; ghi `order_status_history`; ghi chú nội bộ
- [ ] C8 Badge đơn mới + polling 30s, đơn chưa xem in đậm
- [ ] C9 Dashboard: đơn mới/chờ, doanh thu (đơn completed) theo ngày, SP sắp hết hàng, liên hệ chưa đọc
- [ ] C10 Inbox liên hệ: list, đánh dấu đã đọc/đã xử lý
- [ ] C11 Unit test: chuyển trạng thái đơn, tạo mã đơn, trừ/hoàn tồn

## Chất lượng chung (review cuối)
- [ ] Q1 `npm run typecheck` + `npm run build` + `npm test` đều pass
- [ ] Q2 Smoke API bằng curl: auth, quyền, CRUD, giỏ -> đặt hàng -> admin thấy đơn -> confirm trừ tồn
- [ ] Q3 Kiểm tra UI bằng trình duyệt (admin + luồng khách)
- [ ] Q4 Bảo mật: SQL tham số hóa, không lộ password_hash, API admin không truy cập được khi chưa đăng nhập, upload an toàn
- [ ] Q5 Docs: README cập nhật (migrate, admin:create, uploads), `docs/openapi-admin.yaml`, `.gitignore` bỏ qua public/uploads/*
