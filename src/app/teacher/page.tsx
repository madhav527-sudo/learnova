'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatsGrid } from '@/components/dashboard/StatsGrid';
import { Skeleton } from '@/components/ui/Skeleton';
import { Card } from '@/components/ui/Card';
import styles from './page.module.css';

export default function TeacherDashboard() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/teachers/dashboard')
      .then(r => r.json())
      .then(d => setData(d.data || d))
      .catch(console.error);
  }, []);

  return (
    <DashboardLayout role='teacher' pageTitle='Teacher Dashboard'>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Teacher Dashboard</h1>
          <p>Welcome back! Here&apos;s an overview of your classes.</p>
        </div>

        {!data ? (
          <Skeleton height='200px' />
        ) : (
          <>
            <StatsGrid stats={data} />
            <div className={styles.grid}>
              <Card className={styles.section}>
                <h2>Recent Feedback</h2>
                <div className={styles.list}>
                  {data.recentFeedback?.map((act: any, i: number) => (
                    <div key={i} className={styles.listItem}>
                      <span>{act.studentName} rated {act.conceptName}: {act.understandingLevel}/5</span>
                      <span className={styles.time}>{new Date(act.createdAt).toLocaleDateString()}</span>
                    </div>
                  ))}
                </div>
              </Card>
              <Card className={styles.section}>
                <h2>Upcoming Sessions</h2>
                <div className={styles.list}>
                  {data.upcomingSessions?.map((sess: any) => (
                    <div key={sess.id} className={styles.listItem}>
                      <div>
                        <strong>{sess.title}</strong>
                        <p>{sess.subjectName}</p>
                      </div>
                      <span className={styles.time}>{new Date(sess.scheduledAt || sess.startTime).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
