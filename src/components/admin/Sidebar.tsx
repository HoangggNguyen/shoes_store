'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Sidebar.module.css';
import { useAdminCounters } from './useAdminCounters';

const MENU_ITEMS = [
  { name: 'Dashboard', href: '/admin', icon: '📊' },
  { name: 'Sản phẩm', href: '/admin/products', icon: '👟' },
  { name: 'Chiến dịch sale', href: '/admin/campaigns', icon: '🎉' },
  { name: 'Đơn hàng', href: '/admin/orders', icon: '📦' },
  { name: 'Liên hệ', href: '/admin/contacts', icon: '💬' },
  { name: 'Banner', href: '/admin/banners', icon: '🖼️' },
  { name: 'Thương hiệu/Loại', href: '/admin/catalog', icon: '🏷️' },
  { name: 'Tài khoản admin', href: '/admin/users', icon: '👤' },
  { name: 'Cài đặt', href: '/admin/settings', icon: '⚙️' },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const { newOrders } = useAdminCounters();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>ShoesStore Admin</div>
      <nav className={styles.nav}>
        {MENU_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`${styles.link} ${pathname === item.href ? styles.active : ''}`}
          >
            <span className={styles.icon}>{item.icon}</span>
            <span>{item.name}</span>
            {item.href === '/admin/orders' && newOrders > 0 && (
              <span className={styles.badge} aria-label={`${newOrders} đơn mới`}>{newOrders}</span>
            )}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
