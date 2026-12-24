import React from 'react';
import styles from './WelcomeSection.module.css';
import { getGreeting } from '@/lib/utils';
import { Sparkles } from 'lucide-react';

export interface WelcomeSectionProps {
  name: string;
  subtitle?: string;
  emoji?: string;
}

export const WelcomeSection: React.FC<WelcomeSectionProps> = ({
  name,
  subtitle = "Ready to continue your learning journey?",
  emoji = "👋"
}) => {
  const greeting = getGreeting();

  return (
    <div className={styles.wrapper}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          {greeting}, {name}! <span className={styles.emoji}>{emoji}</span>
        </h1>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>
      <div className={styles.iconBg}>
        <Sparkles size={120} strokeWidth={1} />
      </div>
    </div>
  );
};
