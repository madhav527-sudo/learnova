import React from 'react';
import styles from './StatCard.module.css';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  change?: number; // percentage change
  trend?: 'up' | 'down' | 'neutral';
}

export const StatCard: React.FC<StatCardProps> = ({
  icon,
  label,
  value,
  change,
  trend = 'neutral',
  className,
  ...props
}) => {
  return (
    <div className={cn(styles.card, className)} {...props}>
      <div className={styles.iconWrapper}>{icon}</div>
      <div className={styles.content}>
        <h4 className={styles.label}>{label}</h4>
        <div className={styles.valueWrapper}>
          <span className={styles.value}>{value}</span>
          {change !== undefined && (
            <span className={cn(styles.change, styles[trend])}>
              {trend === 'up' && <TrendingUp size={14} />}
              {trend === 'down' && <TrendingDown size={14} />}
              {trend === 'neutral' && <Minus size={14} />}
              {Math.abs(change)}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
