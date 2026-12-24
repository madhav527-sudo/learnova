import React from 'react';
import styles from './ProgressBar.module.css';
import { cn } from '@/lib/utils';

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number; // 0 to 100
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
  color?: string; // CSS color string
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  showText,
  size = 'md',
  color,
  className,
  ...props
}) => {
  const boundedValue = Math.min(100, Math.max(0, value));

  return (
    <div className={cn(styles.wrapper, className)} {...props}>
      <div className={cn(styles.track, styles[size])}>
        <div
          className={styles.fill}
          style={{
            width: `${boundedValue}%`,
            background: color || undefined
          }}
        />
      </div>
      {showText && <span className={styles.text}>{boundedValue}%</span>}
    </div>
  );
};
