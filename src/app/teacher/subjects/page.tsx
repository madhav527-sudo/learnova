'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import styles from './page.module.css';

export default function TeacherSubjectsPage() {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/teachers/subjects')
      .then(r => r.json())
      .then(d => {
        setSubjects(Array.isArray(d.data) ? d.data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout role='teacher' pageTitle='Manage Subjects'>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Manage Subjects</h1>
        </div>
        {loading ? (
          <Skeleton height='260px' />
        ) : (
          <div className={styles.grid}>
            {subjects.map((sub: any) => (
              <Card key={sub.id} className={styles.card}>
                <h3>{sub.name}</h3>
                <p>{sub.code} • Semester {sub.semester}</p>
                <div className={styles.stats}>
                  <span>{sub.enrollments} Students</span>
                  <span>{sub.topics} Topics</span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
