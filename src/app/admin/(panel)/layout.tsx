import { type ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { getAdminFromToken } from '@/server/adminAuth';
import styles from './layout.module.css';
import AdminSidebar from '@/components/admin/Sidebar';
import AdminHeader from '@/components/admin/Header';
import ToastHost from '@/components/admin/Toast';
import '../admin.css';

export const dynamic = 'force-dynamic';

export default async function AdminPanelLayout({ children }: { children: ReactNode }) {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get('admin_session')?.value;

  if (!sessionId) {
    return redirect('/admin/login');
  }

  const session = await getAdminFromToken(sessionId);
  if (!session) {
    return redirect('/admin/login');
  }

  return (
    <div className={styles.container}>
      <ToastHost />
      <AdminSidebar />
      <div className={styles.main}>
        <AdminHeader adminEmail={session.user.email} />
        <div className={styles.content}><div className="admin-content">{children}</div></div>
      </div>
    </div>
  );
}
