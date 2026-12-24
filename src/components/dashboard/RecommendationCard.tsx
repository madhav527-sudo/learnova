import React from 'react';
import styles from './RecommendationCard.module.css';
import { Target, BookOpen, Play, Brain, ChevronRight } from 'lucide-react';
import { Badge } from '../ui/Badge';

export interface RecommendationCardProps {
  type: 'quiz' | 'reading' | 'video' | 'practice';
  title: string;
  description: string;
  reason: string;
  onClick: () => void;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({
  type,
  title,
  description,
  reason,
  onClick
}) => {
  const getIcon = () => {
    switch (type) {
      case 'quiz': return <Target size={20} />;
      case 'reading': return <BookOpen size={20} />;
      case 'video': return <Play size={20} />;
      case 'practice': return <Brain size={20} />;
    }
  };

  return (
    <div className={styles.card} onClick={onClick}>
      <div className={`${styles.iconSection} ${styles[type]}`}>
        {getIcon()}
      </div>
      <div className={styles.content}>
        <div className={styles.header}>
          <h4 className={styles.title}>{title}</h4>
          <Badge variant="purple" size="sm">{reason}</Badge>
        </div>
        <p className={styles.description}>{description}</p>
      </div>
      <div className={styles.action}>
        <ChevronRight size={20} className={styles.chevron} />
      </div>
    </div>
  );
};
