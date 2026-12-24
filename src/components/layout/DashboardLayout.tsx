'use client';
import React, { useState } from 'react';
import { useSession } from 'next-auth/react';
import styles from './DashboardLayout.module.css';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { MobileNav } from './MobileNav';
import { cn } from '@/lib/utils';

export interface DashboardLayoutProps {
  children: React.ReactNode;
  pageTitle?: string;
  role?: 'student' | 'teacher' | 'admin';
  userName?: string;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  pageTitle,
  role,
  userName
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { data: session } = useSession();

  const sessionRole = ((session?.user as any)?.role || '').toLowerCase();
  const resolvedRole: 'student' | 'teacher' | 'admin' =
    role ||
    (sessionRole === 'teacher' || sessionRole === 'admin' ? sessionRole : 'student');
  const resolvedName = userName || session?.user?.name || 'User';

  return (
    <div className={styles.layout}>
      {/* Sidebar - desktop */}
      <div className={cn(styles.sidebarWrapper, isSidebarOpen && styles.sidebarOpen)}>
        <Sidebar role={resolvedRole} userName={resolvedName} />
      </div>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div className={styles.overlay} onClick={() => setIsSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <div className={styles.main}>
        <Header 
          pageTitle={pageTitle} 
          onMenuClick={() => setIsSidebarOpen(true)} 
          userName={resolvedName}
        />
        <main className={styles.content}>
          {children}
        </main>
      </div>

      {/* Mobile Nav - bottom */}
      <MobileNav />
    </div>
  );
};
