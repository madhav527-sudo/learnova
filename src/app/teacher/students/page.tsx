'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Skeleton } from '@/components/ui/Skeleton';
import styles from './page.module.css';

export default function TeacherStudentsPage() {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/teachers/students')
      .then(r => r.json())
      .then(d => {
        setStudents(Array.isArray(d.data) ? d.data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = students.filter(
    s =>
      s.name?.toLowerCase().includes(search.toLowerCase()) ||
      s.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout role='teacher' pageTitle='My Students'>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>My Students</h1>
          <div className={styles.search}>
            <Input placeholder='Search students...' value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>
        {loading ? (
          <Skeleton height='260px' />
        ) : (
          <Card className={styles.tableCard}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Subjects</th>
                  <th>XP / Level</th>
                  <th>Avg Understanding</th>
                  <th>Streak</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s: any) => (
                  <tr key={s.id}>
                    <td>{s.name}</td>
                    <td>{Array.isArray(s.subjects) ? s.subjects.join(', ') : ''}</td>
                    <td>{s.xp} XP (Lvl {s.level})</td>
                    <td>{s.avgUnderstanding}%</td>
                    <td><span className={styles.statusActive}>{s.streak} days</span></td>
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
