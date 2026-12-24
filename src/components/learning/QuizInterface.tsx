'use client';
import React, { useState, useEffect } from 'react';
import styles from './QuizInterface.module.css';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';
import { Clock, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Question {
  id: string;
  text: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
  explanation?: string;
}

export interface QuizInterfaceProps {
  title: string;
  questions: Question[];
  onComplete: (score: number, passed: boolean) => void;
  passMark?: number;
}

export const QuizInterface: React.FC<QuizInterfaceProps> = ({
  title,
  questions,
  onComplete,
  passMark = 70
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(questions.length * 60); // 1 min per question
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (isFinished) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          finishQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isFinished]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleSelect = (optionId: string) => {
    setAnswers(prev => ({ ...prev, [questions[currentIdx].id]: optionId }));
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) setCurrentIdx(prev => prev + 1);
    else finishQuiz();
  };

  const handlePrev = () => {
    if (currentIdx > 0) setCurrentIdx(prev => prev - 1);
  };

  const finishQuiz = () => {
    setIsFinished(true);
    let correct = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctOptionId) correct++;
    });
    const score = Math.round((correct / questions.length) * 100);
    onComplete(score, score >= passMark);
  };

  if (isFinished) {
    const correctCount = Object.keys(answers).filter(qId => {
      const q = questions.find(q => q.id === qId);
      return q?.correctOptionId === answers[qId];
    }).length;
    const score = Math.round((correctCount / questions.length) * 100);
    const passed = score >= passMark;

    return (
      <div className={styles.resultsContainer}>
        <div className={styles.resultsHeader}>
          {passed ? (
            <div className={styles.successIcon}><CheckCircle2 size={64} /></div>
          ) : (
            <div className={styles.failIcon}><XCircle size={64} /></div>
          )}
          <h2 className={styles.resultsTitle}>{passed ? 'Quiz Passed!' : 'Quiz Failed'}</h2>
          <div className={styles.scoreDisplay}>
            <span className={styles.scoreLabel}>Score</span>
            <span className={styles.scoreValue}>{score}%</span>
          </div>
          <p className={styles.resultsSub}>You got {correctCount} out of {questions.length} correct.</p>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentIdx];
  const progress = ((currentIdx + 1) / questions.length) * 100;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.meta}>
          <div className={styles.timer}>
            <Clock size={16} /> {formatTime(timeLeft)}
          </div>
          <span className={styles.questionCount}>Question {currentIdx + 1} of {questions.length}</span>
        </div>
        <ProgressBar value={progress} className={styles.progressBar} />
      </div>

      <div className={styles.questionArea}>
        <h4 className={styles.questionText}>{currentQ.text}</h4>
        
        <div className={styles.optionsList}>
          {currentQ.options.map((opt) => (
            <button
              key={opt.id}
              className={cn(
                styles.optionBtn,
                answers[currentQ.id] === opt.id && styles.optionSelected
              )}
              onClick={() => handleSelect(opt.id)}
            >
              <div className={styles.radioIndicator}>
                {answers[currentQ.id] === opt.id && <div className={styles.radioFill} />}
              </div>
              <span className={styles.optionText}>{opt.text}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.footer}>
        <Button variant="secondary" onClick={handlePrev} disabled={currentIdx === 0}>
          Previous
        </Button>
        <Button onClick={handleNext} disabled={!answers[currentQ.id]}>
          {currentIdx === questions.length - 1 ? 'Submit Quiz' : 'Next Question'}
        </Button>
      </div>
    </div>
  );
};
