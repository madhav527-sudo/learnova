'use client';
import React from 'react';
import styles from './Header.module.css';
import { Menu, Bell } from 'lucide-react';
import { Avatar } from '../ui/Avatar';

export interface HeaderProps {
  pageTitle?: string;
  onMenuClick?: () => void;
  notificationCount?: number;
  userName?: string;
}

export const Header: React.FC<HeaderProps> = ({
  pageTitle = 'Dashboard',
  onMenuClick,
  notificationCount = 0,
  userName = 'User'
}) => {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        {onMenuClick && (
          <button className={styles.menuButton} onClick={onMenuClick}>
            <Menu size={24} />
          </button>
        )}
        <h2 className={styles.title}>{pageTitle}</h2>
      </div>
      
      <div className={styles.right}>
        <button className={styles.notificationBtn}>
          <Bell size={20} />
          {notificationCount > 0 && (
            <span className={styles.badge}>{notificationCount}</span>
          )}
        </button>
        <Avatar name={userName} size="sm" gradientBorder />
      </div>
    </header>
  );
};
