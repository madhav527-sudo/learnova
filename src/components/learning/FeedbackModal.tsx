'use client';
import React, { useState } from 'react';
import styles from './FeedbackModal.module.css';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Star } from 'lucide-react';

export interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (rating: number, notes: string) => void;
  topicName: string;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  topicName
}) => {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    onSubmit(rating, notes);
    setSubmitted(true);
    setTimeout(() => {
      onClose();
      // Reset state after closing
      setTimeout(() => {
        setRating(0);
        setNotes('');
        setSubmitted(false);
      }, 300);
    }, 1500);
  };

  if (submitted) {
    return (
      <Modal isOpen={isOpen} onClose={onClose}>
        <div className={styles.successState}>
          <div className={styles.celebration}>🎉</div>
          <h3 className={styles.successTitle}>Feedback Recorded!</h3>
          <p className={styles.successText}>Your learning model has been updated.</p>
        </div>
      </Modal>
    );
  }

  const footer = (
    <>
      <Button variant="ghost" onClick={onClose}>Cancel</Button>
      <Button onClick={handleSubmit} disabled={rating === 0}>Submit</Button>
    </>
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Rate Your Understanding" footer={footer}>
      <div className={styles.container}>
        <p className={styles.prompt}>
          How well did you understand <strong>{topicName}</strong>?
        </p>
        
        <div className={styles.ratingContainer}>
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              className={styles.starBtn}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              onClick={() => setRating(star)}
            >
              <Star
                size={36}
                className={(hoveredRating || rating) >= star ? styles.starFilled : styles.starEmpty}
                fill={(hoveredRating || rating) >= star ? 'currentColor' : 'none'}
              />
            </button>
          ))}
        </div>
        <div className={styles.ratingLabels}>
          <span>Needs Work</span>
          <span>Got it!</span>
        </div>

        <div className={styles.notesContainer}>
          <label className={styles.label}>Personal Notes (Optional)</label>
          <textarea
            className={styles.textarea}
            placeholder="What was confusing? What clicked?"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
          />
        </div>
      </div>
    </Modal>
  );
};
