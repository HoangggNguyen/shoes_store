import { getPool } from '@/server/db';

export const dynamic = 'force-dynamic';

async function getOrderStats() {
  const pool = getPool();
  const [rows] = await pool.query(
    `SELECT COUNT(*) as count FROM orders WHERE status = 'new'`
  );
  return ((rows as any[])[0]?.count || 0);
}

export default async function AdminDashboard() {
  const newOrdersCount = await getOrderStats();

  return (
    <div>
      <h1>Bảng điều khiển</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginTop: '24px' }}>
        <div style={{ padding: '20px', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'var(--surface)' }}>
          <div style={{ color: 'var(--muted)', fontSize: '14px' }}>Đơn hàng mới</div>
          <div style={{ fontSize: '32px', fontWeight: '900', marginTop: '8px' }}>{newOrdersCount}</div>
        </div>
      </div>
    </div>
  );
}
