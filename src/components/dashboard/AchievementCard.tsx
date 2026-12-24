import React from 'react';
import styles from './AchievementCard.module.css';
import { Lock } from 'lucide-react';

export interface AchievementCardProps {
  name: string;
  description: string;
  emoji: string;
  xp: number;
  unlocked: boolean;
}

export const AchievementCard: React.FC<AchievementCardProps> = ({
  name,
  description,
  emoji,
  xp,
  unlocked
}) => {
  return (
    <div className={`${styles.card} ${unlocked ? styles.unlocked : styles.locked}`}>
      <div className={styles.iconContainer}>
        <span className={styles.emoji}>{emoji}</span>
        {!unlocked && (
          <div className={styles.lockOverlay}>
            <Lock size={20} />
          </div>
        )}
      </div>
      <div className={styles.info}>
        <h4 className={styles.name}>{name}</h4>
        <p className={styles.description}>{description}</p>
        <div className={styles.xpBadge}>+{xp} XP</div>
      </div>
    </div>
  );
};
