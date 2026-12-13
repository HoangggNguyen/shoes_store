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

## Env (`.env`, xem `.env.example`)

`DB_HOST, DB_PORT=3307, DB_USER=shoes, DB_PASSWORD=shoespass, DB_NAME=shoes_store, DB_ALLOW_PUBLIC_KEY=true` (chỉ cho Docker local).

## Trang & API

- `/` trang chủ, `/products` danh sách + lọc, `/products/[slug]` chi tiết, `/contact` liên hệ (suy luận, site gốc không có).
- API: `/api/products`, `/api/products/[slug]`, `/api/products/[slug]/related`, `/api/home`, `/api/filters`, `/api/site-settings`, `/api/contact`, `/api/placeholder`.
- Hợp đồng: [docs/openapi.yaml](docs/openapi.yaml), đặc tả: [docs/spec.md](docs/spec.md), schema: [db/schema.sql](db/schema.sql).

## Ngoài phạm vi

Giỏ hàng, thanh toán, yêu thích, đăng nhập, "pass giày". Nút MUA NGAY / Thêm vào giỏ chuyển tới `/contact?product=<slug>`.
