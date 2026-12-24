'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { SubjectCard } from '@/components/dashboard/SubjectCard';
import { Input } from '@/components/ui/Input';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import styles from './page.module.css';

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/subjects').then(res => res.json()).then(d => { setSubjects(d.data || d); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const filtered = subjects.filter(s => s.name?.toLowerCase().includes(search.toLowerCase()));

  return (
    <DashboardLayout>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Browse Subjects</h1>
          <div className={styles.search}>
            <Input placeholder='Search subjects...' value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>
        {loading ? (
          <div className={styles.grid}><Skeleton height='200px'/><Skeleton height='200px'/><Skeleton height='200px'/></div>
        ) : filtered.length ? (
          <div className={styles.grid}>
            {filtered.map(s => (
              <SubjectCard
                key={s.id}
                id={s.id}
                name={s.name}
                code={s.code}
                teacher={s.teacherName || 'Faculty'}
                progress={s.progressPercent ?? s.progress ?? 0}
                topicsCount={s.topicCount ?? s.topicsCount ?? 0}
                color={s.color}
              />
            ))}
          </div>
        ) : (
          <EmptyState title='No subjects found' description='Try a different search term.' />
        )}
      </div>
    </DashboardLayout>
  );
}
