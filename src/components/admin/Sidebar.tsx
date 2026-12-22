'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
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

/** Event the header's ☰ button sends to open the menu on phones. */
export const OPEN_MENU_EVENT = 'admin:open-menu';

export default function AdminSidebar() {
  const pathname = usePathname();
  const type = useSearchParams().get('type');
  const [open, setOpen] = useState(false);

  // Product pages (list, new, edit) belong to Giày or Phụ kiện depending on ?type=accessory.
  const isActive = (href: string) => {
    const [path, query] = href.split('?');
    if (path === '/admin/products') {
      if (!pathname.startsWith('/admin/products')) return false;
      return (query === 'type=accessory') === (type === 'accessory');
    }
    return pathname === path || pathname.startsWith(path + '/');
  };

  // Close after navigating, and listen for the header button.
  useEffect(() => { setOpen(false); }, [pathname, type]);
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_MENU_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_MENU_EVENT, onOpen);
  }, []);

  // While open on a phone: Escape closes it and the page behind does not scroll.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open]);

  return (
    <>
      {open && <div className={styles.backdrop} onClick={() => setOpen(false)} aria-hidden="true" />}
      <aside className={`${styles.sidebar} ${open ? styles.open : ''}`} id="admin-menu" aria-label="Menu quản trị">
        <div className={styles.logo}>
          <span>thaotranBMT Admin</span>
          <button type="button" className={styles.close} onClick={() => setOpen(false)} aria-label="Đóng menu">×</button>
        </div>
        <nav className={styles.nav}>
          {MENU_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.link} ${isActive(item.href) ? styles.active : ''}`}
              aria-current={isActive(item.href) ? 'page' : undefined}
            >
              <span className={styles.icon}>{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
