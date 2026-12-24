import React from 'react';
import Link from 'next/link';
import styles from './SubjectCard.module.css';
import { ProgressBar } from '../ui/ProgressBar';
import { ArrowRight, BookOpen } from 'lucide-react';

export interface SubjectCardProps {
  id: string;
  name: string;
  code: string;
  teacher: string;
  progress: number;
  topicsCount: number;
  color?: string; // hex code for accent
}

export const SubjectCard: React.FC<SubjectCardProps> = ({
  id,
  name,
  code,
  teacher,
  progress,
  topicsCount,
  color = 'var(--royal-blue)'
}) => {
  return (
    <div className={styles.card} style={{ '--subject-color': color } as React.CSSProperties}>
      <div className={styles.accentBar} />
      
      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <BookOpen size={24} />
        </div>
        <div className={styles.titleInfo}>
          <h3 className={styles.name}>{name}</h3>
          <span className={styles.code}>{code}</span>
        </div>
      </div>

      <div className={styles.body}>
        <p className={styles.teacher}>Taught by {teacher}</p>
        <div className={styles.progressSection}>
          <div className={styles.progressHeader}>
            <span>{progress}% Complete</span>
            <span>{topicsCount} Topics</span>
          </div>
          <ProgressBar value={progress} color="var(--subject-color)" size="sm" />
        </div>
      </div>

      <div className={styles.footer}>
        <Link href={`/subjects/${id}`} className={styles.link}>
          Continue Learning <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
};
