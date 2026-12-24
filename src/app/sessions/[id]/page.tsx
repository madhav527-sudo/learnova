'use client';
import { use, useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { FeedbackModal } from '@/components/learning/FeedbackModal';
import styles from './page.module.css';

export default function SessionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [data, setData] = useState<any>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  useEffect(() => {
    fetch(`/api/sessions/${id}`)
      .then(r => r.json())
      .then(d => setData(d.data || d))
      .catch(console.error);
  }, [id]);

  const handleComplete = async () => {
    await fetch(`/api/sessions/${id}/complete`, { method: 'POST' });
    setData((prev: any) => (prev ? { ...prev, status: 'COMPLETED' } : prev));
    setShowFeedback(true);
  };

  const handleFeedbackSubmit = async (rating: number, notes: string) => {
    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: id,
          understandingLevel: rating,
          notes,
        }),
      });
    } catch (err) {
      console.error(err);
    }
  };

  if (!data) {
    return (
      <DashboardLayout pageTitle='Session'>
        <Skeleton height='400px' />
      </DashboardLayout>
    );
  }

  const isCompleted = (data.status || '').toUpperCase() === 'COMPLETED';

  return (
    <DashboardLayout pageTitle='Session Details'>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h1>{data.title}</h1>
            <p className={styles.subtitle}>
              {data.subjectName} • {new Date(data.scheduledAt || data.startTime).toLocaleString()}
            </p>
          </div>
          {!isCompleted && (
            <Button variant='primary' size='lg' onClick={handleComplete}>
              Complete Session
            </Button>
          )}
        </div>

        <div className={styles.content}>
          <Card className={styles.card}>
            <h2>Concepts Covered</h2>
            <div className={styles.checklist}>
              {data.concepts?.map((c: any) => (
                <label key={c.id} className={styles.checkItem}>
                  <input type='checkbox' defaultChecked={Boolean(c.isCompleted || isCompleted)} />
                  <span>{c.name}</span>
                </label>
              ))}
            </div>
          </Card>

          <Card className={styles.card}>
            <h2>Session Notes & Materials</h2>
            <p className={styles.notes}>
              {data.description || data.notes || 'No specific notes for this session.'}
            </p>
          </Card>
        </div>
      </div>

      <FeedbackModal
        isOpen={showFeedback}
        onClose={() => setShowFeedback(false)}
        onSubmit={handleFeedbackSubmit}
        topicName={data.topicName || data.title}
      />
    </DashboardLayout>
  );
}
