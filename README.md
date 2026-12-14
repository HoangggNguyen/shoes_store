# ShoesStore (clone layout-level của luffypass.com)

Next.js 15 (App Router) + React 19 + TypeScript + MySQL 8 (mysql2). Dữ liệu và hình ảnh đều là demo/placeholder.

## Chạy

```powershell
docker compose up -d db     # MySQL :3307, tự chạy db/schema.sql + db/seed.sql lần đầu
npm install
npm run db:migrate          # Áp dụng schema Phase 2
npm run dev                 # http://localhost:3000
```

Reset DB: `docker compose down -v` rồi `docker compose up -d db`.
Sinh lại seed: `npm run seed:gen`.

## Admin

**Dev Account:** `admin@shoes.local` / `Admin@12345`

```powershell
npm run admin:create -- <email> <password>  # Tạo tài khoản admin khác
```

Truy cập admin: http://localhost:3000/admin/login

Ảnh tải lên qua API admin phải là JPEG, PNG hoặc WebP, tối đa 5 MiB.
Ảnh được thu nhỏ tối đa 1600 × 1600 và lưu dạng WebP trong `public/uploads/`;
hãy sao lưu thư mục này và dùng bộ nhớ bền vững khi triển khai.

Giá khuyến mãi sản phẩm và chiến dịch được tính theo thời gian UTC: bắt đầu có hiệu lực,
kết thúc không còn hiệu lực; giá thấp nhất được chọn và không âm. Với biến thể có giá riêng,
chiến dịch tính trên giá riêng và giá khuyến mãi sản phẩm là mức giá tuyệt đối. Giá phần trăm
được làm tròn đến đồng. Giá lọc và sắp xếp được tính trong MySQL trước phân trang.

## Env (`.env`, xem `.env.example`)

`DB_HOST, DB_PORT=3307, DB_USER=shoes, DB_PASSWORD=shoespass, DB_NAME=shoes_store, DB_ALLOW_PUBLIC_KEY=true` (chỉ cho Docker local).

## Trang & API

- `/` trang chủ, `/products` danh sách + lọc, `/products/[slug]` chi tiết, `/contact` liên hệ (suy luận, site gốc không có).
- API: `/api/products`, `/api/products/[slug]`, `/api/products/[slug]/related`, `/api/home`, `/api/filters`, `/api/site-settings`, `/api/contact`, `/api/placeholder`.
- Hợp đồng: [docs/openapi.yaml](docs/openapi.yaml), đặc tả: [docs/spec.md](docs/spec.md), schema: [db/schema.sql](db/schema.sql).

## Ngoài phạm vi

Giỏ hàng, đặt hàng, thanh toán, tài khoản khách, yêu thích và "pass giày" chưa được triển khai.
Nút MUA NGAY / Thêm vào giỏ hiện chuyển tới `/contact?product=<slug>`.
