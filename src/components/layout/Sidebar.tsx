'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import styles from './Sidebar.module.css';
import { cn, getInitials } from '@/lib/utils';
import { 
  LayoutDashboard, BookOpen, Calendar, TrendingUp, BarChart2, 
  Award, FileText, MessageSquare, User, Users, LogOut
} from 'lucide-react';

interface SidebarProps {
  role?: 'student' | 'teacher' | 'admin';
  userName?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ role = 'student', userName = 'User' }) => {
  const pathname = usePathname();

  const navItems = {
    student: [
      { label: 'Dashboard', href: '/dashboard', icon: <LayoutDashboard size={20} /> },
      { label: 'Subjects', href: '/subjects', icon: <BookOpen size={20} /> },
      { label: 'Sessions', href: '/sessions', icon: <Calendar size={20} /> },
      { label: 'Progress', href: '/progress', icon: <TrendingUp size={20} /> },
      { label: 'Analytics', href: '/analytics', icon: <BarChart2 size={20} /> },
      { label: 'Achievements', href: '/achievements', icon: <Award size={20} /> },
      { label: 'Resources', href: '/resources', icon: <FileText size={20} /> },
      { label: 'AI Chat', href: '/ai', icon: <MessageSquare size={20} /> },
      { label: 'Profile', href: '/profile', icon: <User size={20} /> },
    ],
    teacher: [
      { label: 'Dashboard', href: '/teacher', icon: <LayoutDashboard size={20} /> },
      { label: 'Subjects', href: '/teacher/subjects', icon: <BookOpen size={20} /> },
      { label: 'Sessions', href: '/teacher/sessions', icon: <Calendar size={20} /> },
      { label: 'Students', href: '/teacher/students', icon: <Users size={20} /> },
    ],
    admin: [
      { label: 'Dashboard', href: '/admin', icon: <LayoutDashboard size={20} /> },
      { label: 'Users', href: '/admin/users', icon: <Users size={20} /> },
      { label: 'Subjects', href: '/admin/subjects', icon: <BookOpen size={20} /> },
      { label: 'Analytics', href: '/admin/analytics', icon: <BarChart2 size={20} /> },
    ]
  };

  const items = navItems[role] || navItems.student;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoContainer}>
        <h1 className={styles.logoText}>Learnova</h1>
      </div>
      
      <nav className={styles.nav}>
        {items.map((item) => {
          const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
          return (
            <Link key={item.href} href={item.href} className={cn(styles.navItem, isActive && styles.active)}>
              <span className={styles.icon}>{item.icon}</span>
              <span className={styles.label}>{item.label}</span>
              {isActive && <div className={styles.activeIndicator} />}
            </Link>
          );
        })}
      </nav>

      <div className={styles.userSection}>
        <div className={styles.avatar}>
          {getInitials(userName)}
        </div>
        <div className={styles.userInfo}>
          <p className={styles.userName}>{userName}</p>
          <p className={styles.userRole}>{role}</p>
        </div>
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: '/login' })}
          title="Sign Out"
          style={{
            background: 'transparent',
            border: 'none',
            color: 'inherit',
            cursor: 'pointer',
            padding: '6px',
            display: 'inline-flex',
            alignItems: 'center',
            opacity: 0.75,
          }}
        >
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
};
