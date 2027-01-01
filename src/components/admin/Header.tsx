'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './Header.module.css';
import { OPEN_MENU_EVENT } from './Sidebar';

type ContactNotification = {
  id: number;
  name: string;
  message: string;
  created_at: string;
};

export default function AdminHeader({ adminEmail }: { adminEmail: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [unreadContacts, setUnreadContacts] = useState(0);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState<ContactNotification[]>([]);
  const [notificationsLoading, setNotificationsLoading] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  const loadUnreadContacts = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/contacts?status=new&page=1&limit=5');
      if (!res.ok) return;
      const data = await res.json();
      setUnreadContacts(Number(data.unread) || 0);
      setNotifications(Array.isArray(data.items) ? data.items : []);
    } catch {
      // Keep the last known count if a refresh fails.
    }
  }, []);

  useEffect(() => {
    void loadUnreadContacts();
    const timer = window.setInterval(() => void loadUnreadContacts(), 30_000);
    window.addEventListener('focus', loadUnreadContacts);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', loadUnreadContacts);
    };
  }, [loadUnreadContacts]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (!notificationRef.current?.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setNotificationsOpen(false);
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  async function toggleNotifications() {
    const nextOpen = !notificationsOpen;
    setNotificationsOpen(nextOpen);
    if (nextOpen) {
      setNotificationsLoading(true);
      await loadUnreadContacts();
      setNotificationsLoading(false);
    }
  }

  function openAllContacts() {
    setNotificationsOpen(false);
    router.push('/admin/contacts');
  }

  async function openNotification(id: number) {
    try {
      const res = await fetch(`/api/admin/contacts/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'read' }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.message || `HTTP ${res.status}`);
      }
      setNotifications((items) => items.filter((item) => item.id !== id));
      setUnreadContacts((count) => Math.max(0, count - 1));
    } catch (error) {
      console.error('Failed to mark contact notification as read:', error);
    } finally {
      openAllContacts();
    }
  }

  function formatNotificationTime(value: string) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });
  }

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
        <div className={styles.notificationWrap} ref={notificationRef}>
          <button
            type="button"
            className={styles.notificationBtn}
            aria-label={unreadContacts > 0 ? `Liên hệ chưa đọc: ${unreadContacts}` : 'Xem thông báo'}
            aria-expanded={notificationsOpen}
            aria-haspopup="dialog"
            title="Thông báo"
            onClick={toggleNotifications}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 20h4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {unreadContacts > 0 && (
              <span className={styles.notificationBadge}>
                {unreadContacts > 99 ? '99+' : unreadContacts}
              </span>
            )}
          </button>

          {notificationsOpen && (
            <div className={styles.notificationPanel} role="dialog" aria-label="Thông báo liên hệ">
              <div className={styles.notificationHeader}>
                <strong>Thông báo</strong>
                {unreadContacts > 0 && <span>{unreadContacts} chưa đọc</span>}
              </div>
              <div className={styles.notificationList}>
                {notificationsLoading ? (
                  <div className={styles.emptyNotification}>Đang tải...</div>
                ) : notifications.length > 0 ? (
                  notifications.map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      className={styles.notificationItem}
                      onClick={() => void openNotification(item.id)}
                    >
                      <span className={styles.contactAvatar}>{item.name?.trim().charAt(0).toUpperCase() || '?'}</span>
                      <span className={styles.notificationContent}>
                        <span className={styles.notificationTitle}>
                          <strong>{item.name}</strong> đã gửi liên hệ mới
                        </span>
                        <span className={styles.notificationMessage}>{item.message}</span>
                        <span className={styles.notificationTime}>{formatNotificationTime(item.created_at)}</span>
                      </span>
                      <span className={styles.unreadDot} aria-label="Chưa đọc" />
                    </button>
                  ))
                ) : (
                  <div className={styles.emptyNotification}>Không có liên hệ mới.</div>
                )}
              </div>
              <button type="button" className={styles.viewAllBtn} onClick={openAllContacts}>
                Xem tất cả liên hệ
              </button>
            </div>
          )}
        </div>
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
