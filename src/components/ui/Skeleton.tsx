import React from 'react';
import styles from './Skeleton.module.css';
import { cn } from '@/lib/utils';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circle' | 'card' | 'rect';
  width?: string | number;
  height?: string | number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'text',
  width,
  height,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(styles.skeleton, styles[variant], className)}
      style={{
        width: width ?? (variant === 'circle' ? '2.5rem' : undefined),
        height: height ?? (variant === 'circle' ? '2.5rem' : undefined)
      }}
      {...props}
    />
  );
};
