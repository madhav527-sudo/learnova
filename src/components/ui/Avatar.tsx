import React from 'react';
import styles from './Avatar.module.css';
import { cn, getInitials } from '@/lib/utils';

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  gradientBorder?: boolean;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  name,
  size = 'md',
  gradientBorder,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        styles.avatarWrapper,
        styles[size],
        gradientBorder && styles.gradientBorder,
        className
      )}
      {...props}
    >
      <div className={styles.inner}>
        {src ? (
          <img src={src} alt={alt || name || 'Avatar'} className={styles.image} />
        ) : (
          <span className={styles.initials}>{getInitials(name || 'User')}</span>
        )}
      </div>
    </div>
  );
};
