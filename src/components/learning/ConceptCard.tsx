'use client';
import React, { useState } from 'react';
import styles from './ConceptCard.module.css';
import { CheckCircle2, ChevronDown, ChevronUp, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ConceptCardProps {
  name: string;
  description: string;
  isCompleted?: boolean;
  understanding?: number; // 1 to 5
}

export const ConceptCard: React.FC<ConceptCardProps> = ({
  name,
  description,
  isCompleted,
  understanding = 0
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={cn(styles.card, isExpanded && styles.expanded)}>
      <div className={styles.header} onClick={() => setIsExpanded(!isExpanded)}>
        <div className={styles.titleArea}>
          {isCompleted ? (
            <CheckCircle2 size={20} className={styles.completedIcon} />
          ) : (
            <div className={styles.incompleteIcon} />
          )}
          <h4 className={styles.name}>{name}</h4>
        </div>
        
        <div className={styles.actions}>
          {understanding > 0 && (
            <div className={styles.stars}>
              {[1, 2, 3, 4, 5].map(star => (
                <Star 
                  key={star} 
                  size={14} 
                  className={star <= understanding ? styles.starFilled : styles.starEmpty} 
                  fill={star <= understanding ? "currentColor" : "none"}
                />
              ))}
            </div>
          )}
          <button className={styles.expandBtn}>
            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
        </div>
      </div>
      
      {isExpanded && (
        <div className={styles.content}>
          <p className={styles.description}>{description}</p>
        </div>
      )}
    </div>
  );
};
