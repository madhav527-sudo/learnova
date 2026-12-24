'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import styles from './page.module.css';

export default function TeacherSessionsPage() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/teachers/sessions')
      .then(r => r.json())
      .then(d => {
        setSessions(Array.isArray(d.data) ? d.data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout role='teacher' pageTitle='Manage Sessions'>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Manage Sessions</h1>
        </div>
        {loading ? (
          <Skeleton height='260px' />
        ) : (
          <div className={styles.list}>
            {sessions.map((sess: any) => (
              <Card key={sess.id} className={styles.sessionItem}>
                <div className={styles.info}>
                  <h3>{sess.title}</h3>
                  <p>{sess.subjectName} • {new Date(sess.scheduledAt).toLocaleString()}</p>
                </div>
                <div className={styles.actions}>
                  <span>{sess.status} • {sess.attendanceCount} attended</span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
