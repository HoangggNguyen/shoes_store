import type { RowDataPacket } from "mysql2/promise";
import { getPool } from "@/server/db";

export const dynamic = "force-dynamic";

const STATUS: Record<string, string> = {
  new: "Mới",
  confirmed: "Đã xác nhận",
  shipping: "Đang giao",
  completed: "Hoàn tất",
  cancelled: "Đã hủy",
};
const money = (n: number) => `${Number(n).toLocaleString("vi-VN")}đ`;

export default async function AdminOrdersPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = ((await searchParams).q ?? "").trim().slice(0, 50);
  const db = getPool();
  const like = `%${q}%`;
  const [orders] = await db.query<RowDataPacket[]>(
    `SELECT id, code, customer_name, phone, email, address, note, delivery_method, status, total, created_at
     FROM orders
     ${q ? "WHERE code LIKE ? OR customer_name LIKE ? OR phone LIKE ?" : ""}
     ORDER BY created_at DESC LIMIT 100`,
    q ? [like, like, like] : [],
  );
  const ids = orders.map((o) => o.id);
  const items: Record<number, RowDataPacket[]> = {};
  if (ids.length) {
    const [rows] = await db.query<RowDataPacket[]>(
      "SELECT order_id, product_name, size, color, unit_price, quantity FROM order_items WHERE order_id IN (?) ORDER BY id",
      [ids],
    );
    for (const r of rows) (items[r.order_id] ??= []).push(r);
  }

  return (
    <div>
      <div className="adm-head"><h1>Đơn hàng</h1></div>
      <form method="get" className="adm-toolbar">
        <label className="field grow">
          Tìm theo mã đơn, tên hoặc số điện thoại
          <input name="q" defaultValue={q} placeholder="VD: 0912345678" />
        </label>
        <button className="btn btn-primary" type="submit">Tìm</button>
      </form>

      {!orders.length && <p className="adm-empty">Chưa có đơn hàng.</p>}

      {orders.map((o) => {
        const phone = String(o.phone);
        const zaloPhone = phone.replace(/\D/g, "").replace(/^84/, "0");
        return (
          <article key={o.id} className="adm-card" style={{ padding: 16 }}>
            <header style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <strong>{o.code}</strong>
              <span>
                <span className="adm-pill">{STATUS[o.status] ?? o.status}</span>{" "}
                <span className="muted">{new Date(o.created_at).toLocaleString("vi-VN")}</span>
              </span>
            </header>

            <p style={{ margin: "8px 0" }}>
              <strong>{o.customer_name}</strong> · {phone}
              {o.email && <> · {o.email}</>}
            </p>
            <p style={{ margin: "4px 0" }}>
              {o.delivery_method === "pickup" ? "Nhận tại shop" : "Giao hàng"}: {o.address}
            </p>
            {o.note && <p style={{ margin: "4px 0" }}>Ghi chú: {o.note}</p>}

            <ul style={{ margin: "8px 0", paddingLeft: 18 }}>
              {(items[o.id] ?? []).map((i, idx) => (
                <li key={idx}>
                  {i.product_name} ({i.size}/{i.color}) × {i.quantity} · {money(i.unit_price)}
                </li>
              ))}
            </ul>
            <p style={{ margin: "4px 0" }}><strong>Tổng: {money(o.total)}</strong></p>

            <div className="buy">
              <a className="btn btn-primary" href={`tel:${zaloPhone}`}>Gọi {phone}</a>
              <a className="btn" href={`https://zalo.me/${zaloPhone}`} target="_blank" rel="noopener noreferrer">Nhắn Zalo</a>
              {o.email && <a className="btn" href={`mailto:${o.email}`}>Gửi email</a>}
            </div>
          </article>
        );
      })}
    </div>
  );
}
