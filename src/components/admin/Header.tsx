'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import styles from './Header.module.css';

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
      <div className={styles.spacer} />
      <div className={styles.userSection}>
        <span className={styles.email}>{adminEmail}</span>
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
