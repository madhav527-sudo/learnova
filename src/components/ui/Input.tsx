'use client';
import React, { useState } from 'react';
import styles from './Input.module.css';
import { cn } from '@/lib/utils';
import { Eye, EyeOff } from 'lucide-react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  as?: 'input' | 'textarea' | 'select';
  options?: { label: string; value: string }[];
}

export const Input = React.forwardRef<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement, InputProps>(
  ({ className, label, error, icon, as = 'input', type = 'text', options, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const currentType = isPassword ? (showPassword ? 'text' : 'password') : type;

    return (
      <div className={styles.wrapper}>
        {label && <label className={styles.label}>{label}</label>}
        <div className={styles.inputContainer}>
          {icon && <span className={styles.icon}>{icon}</span>}
          
          {as === 'textarea' ? (
            <textarea
              ref={ref as any}
              className={cn(styles.input, Boolean(icon) && styles.hasIcon, Boolean(error) && styles.hasError, className)}
              {...(props as any)}
            />
          ) : as === 'select' ? (
            <select
              ref={ref as any}
              className={cn(styles.input, Boolean(icon) && styles.hasIcon, Boolean(error) && styles.hasError, className)}
              {...(props as any)}
            >
              {options?.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          ) : (
            <input
              ref={ref as any}
              type={currentType}
              className={cn(styles.input, Boolean(icon) && styles.hasIcon, isPassword && styles.hasPasswordToggle, Boolean(error) && styles.hasError, className)}
              {...(props as any)}
            />
          )}

          {isPassword && (
            <button
              type="button"
              className={styles.passwordToggle}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}
        </div>
        {error && <span className={styles.errorMessage}>{error}</span>}
      </div>
    );
  }
);
Input.displayName = 'Input';
