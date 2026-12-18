# Spec Phase 3: Giỏ hàng, đặt hàng phía khách và hoàn thiện admin

Người thực hiện: trinv
Ngày lập: 18/12/2026
Trạng thái chung: **đã code, chưa kiểm chứng trên server thật** (xem mục 7 và `docs/phase3-checklist.md`).

Phase 3 ghi lại những việc đã làm sau Wave A–B của Phase 2: luồng giỏ hàng và đặt hàng phía khách, các chức năng admin bổ sung, làm lại giao diện admin, và các thay đổi phạm vi do khách xác nhận.

## 1. Quyết định phạm vi (khách xác nhận)

Đã **bỏ khỏi phạm vi** và đã xóa code:

| Hạng mục | Đường dẫn | Ghi chú |
|---|---|---|
| Tổng quan (Dashboard) | `/admin` | `/admin` chuyển sang `/admin/products`. Sau đăng nhập vào thẳng `/admin/products`. |
| Chiến dịch giảm giá | `/admin/campaigns` | Bỏ trang, API, `campaignSchema`. Giá sale theo từng sản phẩm vẫn dùng được. |
| Quản lý đơn hàng admin | `/admin/orders` | Bỏ danh sách, chi tiết, đổi trạng thái, trừ/hoàn tồn kho, ghi chú nội bộ, in đơn, badge đơn mới. |

Vẫn giữ: giỏ hàng, đặt hàng, tra cứu đơn, nút Zalo (phía khách), hộp thư liên hệ, tài khoản admin, giới hạn ảnh.

## 2. Hạng mục đã thực hiện

| ID | Hạng mục | Nội dung | File chính |
|---|---|---|---|
| P3-01 | Giỏ hàng | API `/api/cart` (GET, POST, PATCH, DELETE), cookie `cart_token` httpOnly 30 ngày. Kiểm tồn kho, giá lấy từ server. Trang `/cart`, icon giỏ và số lượng ở header. | `src/server/cartService.ts`, `src/app/api/cart/route.ts`, `src/components/cart/CartView.tsx`, `src/lib/cartClient.ts` |
| P3-02 | Đặt hàng | Trang `/checkout` (COD hoặc nhận tại shop, ghi rõ chưa thanh toán online). `POST /api/orders` chạy trong một transaction. | `src/server/orderService.ts`, `src/app/api/orders/route.ts`, `src/components/cart/CheckoutForm.tsx` |
| P3-03 | Thành công và tra cứu | `/order/success` hiện mã đơn. `/order/lookup` tra cứu bằng mã đơn và số điện thoại. | `src/app/(site)/order/*`, `src/components/cart/OrderLookupForm.tsx` |
| P3-04 | Liên hệ từ giỏ | Nút "Liên hệ shop" sang `/contact?cart=1`, điền sẵn nội dung giỏ. | `src/components/ContactForm.tsx`, `src/lib/cartClient.ts` |
| P3-05 | Nút Zalo | Trang thành công sao chép nội dung đơn rồi mở Zalo của shop. Số Zalo cấu hình ở Cài đặt. | `src/components/cart/ZaloButton.tsx`, `src/lib/zaloMessage.ts` |
| P3-06 | Giới hạn 6–12 ảnh | Tối đa 12 ảnh mỗi sản phẩm. Cần tối thiểu 6 ảnh mới được bật hiển thị. | `src/server/imageLimits.ts`, `src/server/imageService.ts` |
| P3-07 | Hộp thư liên hệ | `/admin/contacts`: lọc theo trạng thái, đánh dấu đã đọc, đã xử lý, chưa đọc. | `src/components/admin/ContactInbox.tsx`, `src/app/api/admin/contacts/*` |
| P3-08 | Tài khoản admin | `/admin/users`: thêm, khóa hoặc mở khóa, đặt lại mật khẩu. | `src/components/admin/UserManager.tsx`, `src/app/api/admin/users/*`, `src/server/adminUsers.ts` |
| P3-09 | Giao diện admin | Bảng có khung, thanh công cụ gọn, nhãn trạng thái màu, tìm kiếm tự chạy sau 350ms. Áp dụng cho danh sách sản phẩm. | `src/app/admin/admin.css`, `src/components/admin/AdminProductList.tsx` |
| P3-10 | Sửa sản phẩm | `/admin/products/[mã]` chia 3 tab: Thông tin, Biến thể, Hình ảnh. Mô tả có Soạn thảo và Xem trước. Gán ảnh theo màu bằng ô chọn lấy từ danh sách biến thể. | `src/components/admin/ProductEditor.tsx`, `ProductForm.tsx`, `VariantManager.tsx`, `ImageManager.tsx` |
| P3-11 | Thanh tiến trình | Thanh gradient 3px ở mép trên khi chuyển trang. Trang admin còn có lớp phủ vòng xoay ở giữa màn hình, chặn click và phím cho tới khi trang mới hiện ra. | `src/components/NavProgress.tsx`, `src/app/globals.css` |
| P3-12 | Dọn code theo phạm vi | Xóa code của Dashboard, Chiến dịch sale, Quản lý đơn. Bỏ các mục menu tương ứng. | xem mục 1 |

## 3. Thiết kế chính

**Giỏ hàng và giá**
- Giá luôn lấy từ server bằng `loadVariants()` (`src/server/variantPricing.ts`), dùng biểu thức SQL `effectivePriceSql`. Client không gửi giá.
- Mỗi dòng giỏ tối đa 20 sản phẩm và không vượt tồn kho. Giỏ hiển thị cảnh báo khi hết hàng, không đủ hàng hoặc giá đổi kể từ lúc thêm.
- Thay đổi giỏ yêu cầu cùng origin (kiểm tra `Origin` hoặc `Referer`).

**Đặt hàng**
- Một transaction: khóa dòng giỏ, khóa biến thể (`FOR UPDATE`), kiểm tồn kho lần nữa, lưu snapshot tên, size, màu, giá, rồi xóa giỏ.
- Mã đơn `SS-YYYYMMDD-NNNN` theo ngày Việt Nam (UTC+7), thử lại nếu trùng mã.
- Số điện thoại Việt Nam được chuẩn hóa (`+84`, `84` thành `0`) và kiểm định dạng.
- Chống spam: ô ẩn `website` (honeypot) và giới hạn 10 lần mỗi 15 phút theo IP.
- Hiện tại đặt hàng **không trừ tồn kho**. Việc trừ tồn nằm ở bước xác nhận đơn của admin, mà bước này đã bị bỏ (xem mục 6).

**Tra cứu đơn**
- Mã sai hay số điện thoại sai đều trả về cùng một kết quả "không tìm thấy", nên không thể dò đơn của người khác. Giới hạn 10 lần mỗi 15 phút theo IP.

**Nút Zalo**
- Zalo không cho điền sẵn nội dung qua đường dẫn. Nút sao chép nội dung đơn vào clipboard rồi mở `https://zalo.me/<số>`. Khách vẫn phải tự dán và bấm gửi.
- Tóm tắt đơn chỉ lưu trong `sessionStorage` của tab đó. Nếu không có số Zalo trong Cài đặt hoặc không có tóm tắt, nút không hiện.
- Không dùng Zalo OA hoặc ZNS (có phí).

**Giới hạn ảnh**
- Thêm ảnh khóa dòng sản phẩm trong transaction để hai lần tải cùng lúc không vượt 12.
- Sản phẩm mới tạo ở trạng thái ẩn. Bật hiển thị cần tối thiểu 6 ảnh.
- Xóa ảnh bị chặn nếu sản phẩm đang hiển thị và số ảnh sẽ xuống dưới 6.
- Nén ảnh đã có từ trước (`sharp`, thu nhỏ tối đa 1600px, lưu WebP).

**Tài khoản admin**
- Mật khẩu tối thiểu 8 ký tự, băm bcrypt. API không bao giờ trả `password_hash`.
- Không tự khóa tài khoản của mình. Luôn còn ít nhất một admin đang hoạt động (khóa tất cả dòng admin trong transaction để hai yêu cầu cùng lúc không qua mặt được).
- Khóa tài khoản hoặc đổi mật khẩu sẽ xóa các phiên đăng nhập hiện có của tài khoản đó.

**Thanh tiến trình và lớp phủ**
- Bắt click ở pha capture (Next `<Link>` luôn gọi `preventDefault`, nên không thể dựa vào `defaultPrevented`).
- Lớp phủ chỉ áp dụng cho trang admin, trừ trang đăng nhập. Nền mờ và vòng xoay hiện sau 150ms để chuyển trang nhanh không bị nháy.
- Tự tắt sau 30 giây nếu việc chuyển trang không hoàn tất.

## 4. Thay đổi dữ liệu

Migration `db/migrations/004_orders_zalo.sql` (đã áp vào DB đang chạy, `db/schema.sql` đã cập nhật):
- `orders.admin_note` (TEXT, hiện không còn nơi nào dùng).
- `site_settings.zalo_phone` (VARCHAR 30).

Còn trong DB nhưng không còn giao diện dùng: bảng `sale_campaigns`, `sale_campaign_targets`, cột `orders.viewed_at`, `orders.admin_note`.

## 5. Giao diện admin sau thay đổi phạm vi

Menu bên trái: Sản phẩm, Liên hệ, Banner, Thương hiệu/Loại, Tài khoản admin, Cài đặt.

Đã làm lại theo kiểu mới: danh sách sản phẩm, trang sửa và thêm sản phẩm. **Chưa làm lại:** Liên hệ, Banner, Thương hiệu/Loại, Tài khoản admin, Cài đặt. Các trang này đã nhận kiểu chữ và ô nhập mới nhưng chưa chuyển sang dạng bảng có khung.

## 6. Vấn đề mở và rủi ro

1. **Đơn khách đặt không có nơi xử lý.** Khách đặt hàng được và đơn lưu vào bảng `orders`, nhưng admin không còn màn hình để xem. Tồn kho không bao giờ được trừ nên có thể bán vượt. Cần khách chốt một trong hai hướng: bỏ luôn giỏ hàng và đặt hàng (chỉ giữ liên hệ và Zalo), hoặc khôi phục trang quản lý đơn. Trong lúc chờ, không nên để khách đặt hàng thật.
2. **Giá hiệu lực có hai nguồn.** `effectivePrice()` (TypeScript) và `effectivePriceSql` chưa có test chứng minh hai nơi cho cùng kết quả. Spec Phase 2 (mục B8) yêu cầu một hàm duy nhất.
3. **Bộ giới hạn tốc độ nằm trong bộ nhớ của tiến trình.** Chạy nhiều instance thì giới hạn không chung. Cần Redis nếu mở rộng.
4. **`npm test` lỗi trên Node 20** vì cờ `--experimental-strip-types` cần Node 22.6 trở lên. Tạm thời chạy test bằng `tsx`.
5. **Lớp phủ loading chưa được xác nhận trên trình duyệt.** Chỉ chạy khi bấm link. Các nút gọi `router.push()` (ví dụ sau khi lưu sản phẩm mới) chưa có lớp phủ.
6. **Khi chạy `next dev`, mỗi trang biên dịch ở lần mở đầu tiên** (đo được 7 đến 15 giây). Đây không phải lỗi code. Cần `npm run build` rồi `npm start` để đo tốc độ thật.
7. **`hang-muc.csv` và `bao-gia-hang-muc.csv` chưa cập nhật** theo thay đổi phạm vi. Số ngày công cần tính lại.
8. **Kiểm tra kiểu gần nhất:** lần chạy `tsc --noEmit` sau khi xóa code là sạch (exit 0). Sau đó tôi sửa giao diện sản phẩm và lệnh `tsc` bị quá thời gian, chỉ có kết quả từ công cụ kiểm tra lỗi của editor (không lỗi).

## 7. Cách kiểm chứng

- Unit test: 42 test pass (chạy bằng `tsx`), gồm mã đơn, số điện thoại, giới hạn tốc độ, giới hạn ảnh, quy tắc tài khoản admin, nội dung Zalo, tính giá sale, CSRF, upload, biến thể, sản phẩm.
- Chưa có smoke test API (curl) và chưa kiểm tra bằng trình duyệt. Danh sách việc cần kiểm tra nằm trong `docs/phase3-checklist.md`.

## 8. Ngoài phạm vi Phase 3

Cổng thanh toán online, vận chuyển tự động, tài khoản khách, thông báo qua email hoặc Telegram, Zalo OA/ZNS, triển khai VPS.
