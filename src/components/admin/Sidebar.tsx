'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import styles from './Sidebar.module.css';

const MENU_ITEMS = [
  { name: 'Giày', href: '/admin/products', icon: '👟' },
  { name: 'Phụ kiện', href: '/admin/products?type=accessory', icon: '👜' },
  { name: 'Đơn hàng', href: '/admin/orders', icon: '🧾' },
  { name: 'Liên hệ', href: '/admin/contacts', icon: '💬' },
  { name: 'Banner', href: '/admin/banners', icon: '🖼️' },
  { name: 'Thương hiệu/Loại', href: '/admin/catalog', icon: '🏷️' },
  { name: 'Tài khoản admin', href: '/admin/users', icon: '👤' },
  { name: 'Cài đặt', href: '/admin/settings', icon: '⚙️' },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const type = useSearchParams().get('type');
  // Product pages (list, new, edit) belong to Giày or Phụ kiện depending on ?type=accessory.
  const isActive = (href: string) => {
    const [path, query] = href.split('?');
    if (path === '/admin/products') {
      if (!pathname.startsWith('/admin/products')) return false;
      return (query === 'type=accessory') === (type === 'accessory');
    }
    return pathname === path || pathname.startsWith(path + '/');
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>thaotranBMT Admin</div>
      <nav className={styles.nav}>
        {MENU_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`${styles.link} ${isActive(item.href) ? styles.active : ''}`}
          >
            <span className={styles.icon}>{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
