import Link from 'next/link';
import { formatVnd } from '@/lib/api';
import { dashboardData, LOW_STOCK_THRESHOLD } from '@/server/dashboard';

export const dynamic = 'force-dynamic';

function Stat({ label, value, href }: { label: string; value: number; href: string }) {
  return (
    <Link href={href} className="adm-stat">
      <div className="label">{label}</div>
      <div className="value">{value}</div>
    </Link>
  );
}

export default async function AdminDashboard() {
  const d = await dashboardData();
  return (
    <div>
      <div className="adm-head"><h1>Bảng điều khiển</h1></div>
      <div className="adm-stats">
        <Stat label="Đơn hàng mới" value={d.newOrders} href="/admin/orders" />
        <Stat label="Đơn đang xử lý" value={d.processing} href="/admin/orders" />
        <Stat label="Liên hệ chưa đọc" value={d.unreadContacts} href="/admin/contacts" />
        <Stat label="Biến thể sắp hết hàng" value={d.lowStock.length} href="#low-stock" />
      </div>

      <h2>Đơn mới nhất</h2>
      <div className="adm-card">
        <div className="adm-table-wrap">
          <table>
            <thead><tr><th>Mã đơn</th><th>Khách hàng</th><th className="num">Tổng tiền</th><th>Ngày đặt</th></tr></thead>
            <tbody>{d.latest.map((o) => (
              <tr key={o.id} style={{ fontWeight: o.viewed ? 400 : 700 }}>
                <td><Link href={`/admin/orders/${o.id}`}>{o.code}</Link></td><td>{o.customer}</td>
                <td className="num">{formatVnd(o.total)}</td><td>{new Date(o.createdAt).toLocaleString('vi-VN')}</td>
              </tr>
            ))}</tbody>
          </table>
          {!d.latest.length && <div className="adm-empty">Không có đơn mới.</div>}
        </div>
      </div>

      <h2>Doanh thu (đơn hoàn tất, 14 ngày gần nhất)</h2>
      <div className="adm-card">
        <div className="adm-table-wrap">
          <table>
            <thead><tr><th>Ngày</th><th className="num">Số đơn</th><th className="num">Doanh thu</th></tr></thead>
            <tbody>{d.revenue.map((r) => <tr key={r.day}><td>{r.day}</td><td className="num">{r.orders}</td><td className="num">{formatVnd(r.revenue)}</td></tr>)}</tbody>
          </table>
          {!d.revenue.length && <div className="adm-empty">Chưa có đơn hoàn tất.</div>}
        </div>
      </div>

      <h2 id="low-stock">Sắp hết hàng (tồn ≤ {LOW_STOCK_THRESHOLD})</h2>
      <div className="adm-card">
        <div className="adm-table-wrap">
          <table>
            <thead><tr><th>Sản phẩm</th><th>Màu</th><th>Size</th><th className="num">Còn lại</th></tr></thead>
            <tbody>{d.lowStock.map((v, i) => <tr key={i}><td><Link href={`/admin/products/${v.id}`}>{v.name}</Link></td><td>{v.color}</td><td>{v.size}</td><td className="num"><span className="adm-pill bad">{v.stock}</span></td></tr>)}</tbody>
          </table>
          {!d.lowStock.length && <div className="adm-empty">Không có biến thể nào sắp hết.</div>}
        </div>
      </div>
    </div>
  );
}
