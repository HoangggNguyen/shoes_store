# Phase 3 – Checklist nghiệm thu

Người thực hiện: trinv. Cập nhật: 18/12/2026.
Spec: `docs/spec-phase3.md`.

Quy ước: `[x]` chỉ dùng khi đã kiểm chứng thật (test hoặc chạy thử). `[ ]` là chưa kiểm chứng. Mục ghi *(đã code)* nghĩa là code đã viết nhưng chưa chạy thử trên server hay trình duyệt.

## A. Giỏ hàng (P3-01)
- [ ] A1 Thêm vào giỏ từ trang chi tiết, bắt buộc chọn màu và size *(đã code)*
- [ ] A2 "MUA NGAY" thêm vào giỏ rồi chuyển sang `/checkout` *(đã code)*
- [ ] A3 Không thêm vượt tồn kho, tối đa 20 mỗi dòng *(đã code)*
- [ ] A4 `/cart`: đổi số lượng, xóa dòng, tổng tiền *(đã code)*
- [ ] A5 Cảnh báo hết hàng, không đủ hàng, giá đổi *(đã code)*
- [ ] A6 Icon giỏ và số lượng ở header cập nhật ngay sau khi thêm *(đã code)*
- [ ] A7 Cookie `cart_token` là httpOnly, giỏ giữ lại khi tải lại trang *(đã code)*
- [ ] A8 Thay đổi giỏ từ origin lạ bị từ chối (403) *(đã code)*

## B. Đặt hàng và tra cứu (P3-02, P3-03, P3-04)
- [ ] B1 `/checkout` kiểm tra họ tên, số điện thoại Việt Nam, địa chỉ (bắt buộc khi giao tận nơi) *(đã code)*
- [ ] B2 Đặt hàng thành công: tạo đơn, lưu snapshot tên, size, màu, giá, xóa giỏ *(đã code)*
- [ ] B3 Mã đơn đúng dạng `SS-YYYYMMDD-NNNN`, hai đơn đặt cùng lúc không trùng mã *(đã code)*
- [ ] B4 Giá trong đơn lấy từ server, sửa giá ở client không có tác dụng *(đã code)*
- [ ] B5 Không đủ tồn kho khi đặt: từ chối với thông báo rõ, không tạo đơn *(đã code)*
- [ ] B6 Honeypot và giới hạn 10 lần mỗi 15 phút hoạt động *(đã code)*
- [ ] B7 `/order/success` hiện đúng mã đơn *(đã code)*
- [ ] B8 `/order/lookup` đúng mã và số điện thoại thì hiện đơn *(đã code)*
- [ ] B9 Sai mã hoặc sai số điện thoại đều trả "không tìm thấy" như nhau *(đã code)*
- [ ] B10 Nút "Liên hệ shop" từ giỏ điền sẵn nội dung giỏ vào form liên hệ *(đã code)*
- [x] B11 Test mã đơn, chuẩn hóa số điện thoại, giới hạn tốc độ (`tests/order-utils.test.ts`)

## C. Nút Zalo (P3-05)
- [ ] C1 Cài đặt có ô "Số Zalo nhận đơn", lưu được *(đã code)*
- [ ] C2 Trang thành công hiện nút khi có số Zalo và tóm tắt đơn *(đã code)*
- [ ] C3 Bấm nút: sao chép nội dung đơn và mở Zalo của shop *(đã code)*
- [ ] C4 Không có số Zalo thì không hiện nút *(đã code)*
- [x] C5 Test nội dung tin nhắn và đường dẫn Zalo (`tests/misc-rules.test.ts`)

## D. Giới hạn ảnh (P3-06)
- [ ] D1 Không tải quá 12 ảnh, tải đồng thời cũng không vượt *(đã code)*
- [ ] D2 Bật "Hiển thị" khi dưới 6 ảnh bị từ chối *(đã code)*
- [ ] D3 Sản phẩm mới tạo ở trạng thái ẩn *(đã code)*
- [ ] D4 Xóa ảnh khi sản phẩm đang hiển thị và còn đúng 6 ảnh bị chặn *(đã code)*
- [ ] D5 Giao diện hiện bộ đếm `x/12` và cảnh báo khi dưới 6 *(đã code)*
- [x] D6 Test hàm giới hạn ảnh (`tests/misc-rules.test.ts`)

## E. Hộp thư liên hệ (P3-07)
- [ ] E1 Danh sách tin nhắn, lọc theo trạng thái, phân trang *(đã code)*
- [ ] E2 Đánh dấu đã đọc, đã xử lý, chưa đọc *(đã code)*
- [ ] E3 Tin nhắn có sản phẩm quan tâm thì có đường dẫn tới sản phẩm *(đã code)*

## F. Tài khoản admin (P3-08)
- [ ] F1 Thêm tài khoản (email không trùng, mật khẩu từ 8 ký tự) *(đã code)*
- [ ] F2 Khóa và mở khóa tài khoản *(đã code)*
- [ ] F3 Không thể tự khóa tài khoản của mình *(đã code)*
- [ ] F4 Không thể khóa admin hoạt động cuối cùng *(đã code)*
- [ ] F5 Khóa hoặc đổi mật khẩu thì phiên đăng nhập cũ của tài khoản đó bị hủy *(đã code)*
- [ ] F6 API không trả `password_hash` *(đã code)*
- [x] F7 Test quy tắc khóa tài khoản (`tests/misc-rules.test.ts`)

## G. Giao diện admin (P3-09, P3-10, P3-11)
- [ ] G1 Danh sách sản phẩm: bảng có khung, nhãn trạng thái, tìm kiếm tự chạy, phân trang *(đã code)*
- [ ] G2 Trang sửa sản phẩm có 3 tab và giữ dữ liệu đang nhập khi đổi tab *(đã code)*
- [ ] G3 Tab Biến thể: thêm, sửa, xóa; hết hàng và sắp hết có nhãn màu *(đã code)*
- [ ] G4 Tab Hình ảnh: tải lên, kéo thả sắp xếp, chọn ảnh đại diện, gán màu, xóa *(đã code)*
- [ ] G5 Mô tả có Soạn thảo và Xem trước Markdown *(đã code)*
- [ ] G6 Thanh Lưu thay đổi luôn thấy khi cuộn *(đã code)*
- [ ] G7 Thanh tiến trình chạy khi bấm link nội bộ *(đã code)*
- [ ] G8 Trang admin có lớp phủ vòng xoay, chặn click và phím trong lúc chờ *(đã code)*
- [ ] G9 Lớp phủ tự tắt khi trang mới hiện ra và sau tối đa 30 giây *(đã code)*
- [ ] G10 Các trang Liên hệ, Banner, Thương hiệu/Loại, Tài khoản admin, Cài đặt làm lại theo kiểu bảng mới

## H. Dọn theo thay đổi phạm vi (P3-12)
- [x] H1 Xóa trang, API, component của Dashboard, Chiến dịch sale, Quản lý đơn
- [x] H2 Sidebar chỉ còn: Sản phẩm, Liên hệ, Banner, Thương hiệu/Loại, Tài khoản admin, Cài đặt
- [x] H3 `/admin` chuyển sang `/admin/products`, đăng nhập xong vào thẳng `/admin/products`
- [x] H4 `tsc --noEmit` sạch sau khi xóa (lần chạy ngay sau khi xóa)
- [x] H5 42 test pass sau khi xóa
- [x] H6 `docs/danh-sach-trang.csv` ghi 3 trang "Đã bỏ khỏi phạm vi (khách yêu cầu)"
- [ ] H7 Cập nhật `docs/hang-muc.csv` và `docs/bao-gia-hang-muc.csv`, tính lại số ngày công

## I. Dữ liệu
- [x] I1 Migration `004_orders_zalo.sql` áp vào DB đang chạy không lỗi
- [x] I2 `db/schema.sql` có `orders.admin_note` và `site_settings.zalo_phone`
- [ ] I3 Chạy `npm run db:migrate` hai lần liên tiếp không lỗi

## J. Việc còn mở (cần quyết định hoặc xử lý)
- [ ] J1 **Quyết định với khách:** đơn khách đặt không có nơi xử lý và tồn kho không được trừ. Chọn: bỏ giỏ hàng và đặt hàng, hoặc khôi phục quản lý đơn
- [ ] J2 Thống nhất nguồn tính giá (`effectivePrice` và `effectivePriceSql`) và thêm test so sánh hai bên
- [ ] J3 Đổi script `npm test` sang `tsx` hoặc nâng Node lên 22.6 trở lên
- [ ] J4 Nếu chạy nhiều instance: chuyển bộ giới hạn tốc độ sang Redis
- [ ] J5 Các nút dùng `router.push()` cũng hiện lớp phủ loading

## K. Kiểm tra chất lượng chung
- [ ] K1 `npm run typecheck` sạch (lần gần nhất bị quá thời gian)
- [ ] K2 `npm run build` thành công
- [ ] K3 Smoke test API bằng curl: thêm giỏ, đặt hàng, tra cứu, các lỗi
- [ ] K4 Kiểm tra giao diện trên trình duyệt: luồng khách và trang admin
- [ ] K5 Kiểm tra bảo mật: SQL tham số hóa, không lộ `password_hash`, API admin cần đăng nhập, upload an toàn
- [ ] K6 Cập nhật README (migrate, admin:create, uploads) và `docs/openapi-admin.yaml`
