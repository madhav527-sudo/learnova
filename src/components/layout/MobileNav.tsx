'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './MobileNav.module.css';
import { cn } from '@/lib/utils';
import { Home, BookOpen, MessageSquare, TrendingUp, User } from 'lucide-react';

export const MobileNav: React.FC = () => {
  const pathname = usePathname();

  const navItems = [
    { label: 'Home', href: '/dashboard', icon: <Home size={24} /> },
    { label: 'Subjects', href: '/subjects', icon: <BookOpen size={24} /> },
    { label: 'AI', href: '/chat', icon: <MessageSquare size={24} /> },
    { label: 'Progress', href: '/progress', icon: <TrendingUp size={24} /> },
    { label: 'Profile', href: '/profile', icon: <User size={24} /> },
  ];

  return (
    <nav className={styles.mobileNav}>
      {navItems.map((item) => {
        const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
        return (
          <Link key={item.href} href={item.href} className={styles.navItem}>
            <div className={cn(styles.iconWrapper, isActive && styles.active)}>
              {item.icon}
            </div>
            <span className={cn(styles.label, isActive && styles.activeLabel)}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
};
