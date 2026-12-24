'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import styles from './page.module.css';

export default function AdminSubjectsPage() {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/subjects')
      .then(r => r.json())
      .then(d => {
        setSubjects(Array.isArray(d.data) ? d.data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout role='admin' pageTitle='Subject Management'>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Subject Management</h1>
        </div>
        {loading ? (
          <Skeleton height='300px' />
        ) : (
          <Card className={styles.tableCard}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Subject Name</th>
                  <th>Code</th>
                  <th>Faculty</th>
                  <th>Enrolled</th>
                  <th>Topics</th>
                </tr>
              </thead>
              <tbody>
                {subjects.map((sub: any) => (
                  <tr key={sub.id}>
                    <td>{sub.name}</td>
                    <td>{sub.code}</td>
                    <td>{sub.teacherName}</td>
                    <td>{sub.enrollments}</td>
                    <td>{sub.topics}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
