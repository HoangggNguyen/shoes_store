'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import styles from './Header.module.css';
import { OPEN_MENU_EVENT } from './Sidebar';

export default function AdminHeader({ adminEmail }: { adminEmail: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    try {
      await fetch('/api/admin/auth/logout', { method: 'POST' });
      router.push('/admin/login');
    } catch (e) {
      console.error('Logout failed:', e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <header className={styles.header}>
      {/* Only visible on phones, where the sidebar is a drawer. */}
      <button type="button" className={styles.menuBtn} aria-label="Mở menu" aria-controls="admin-menu"
        onClick={() => window.dispatchEvent(new Event(OPEN_MENU_EVENT))}>☰</button>
      <span className={styles.brand}>thaotranBMT</span>
      <div className={styles.spacer} />
      <div className={styles.userSection}>
        <span className={styles.email} title={adminEmail}>{adminEmail}</span>
        <button
          onClick={handleLogout}
          disabled={loading}
          className={styles.logoutBtn}
        >
          {loading ? 'Đang đăng xuất...' : 'Đăng xuất'}
        </button>
      </div>
    </header>
  );
}
