'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import styles from './page.module.css';
import Link from 'next/link';

export default function SessionsPage() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'upcoming'|'completed'|'all'>('upcoming');

  useEffect(() => {
    fetch('/api/sessions').then(r => r.json()).then(d => { setSessions(d.data || d); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const filtered = sessions.filter(s => {
    const status = (s.status || '').toUpperCase();
    if (tab === 'all') return true;
    if (tab === 'upcoming') return status === 'UPCOMING' || status === 'LIVE' || status === 'SCHEDULED';
    if (tab === 'completed') return status === 'COMPLETED';
    return true;
  });

  return (
    <DashboardLayout>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Learning Sessions</h1>
          <div className={styles.tabs}>
            {['upcoming', 'completed', 'all'].map(t => (
              <button key={t} className={`${styles.tabBtn} ${tab === t ? styles.activeTab : ''}`} onClick={() => setTab(t as any)}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>
        
        {loading ? (
          <div className={styles.grid}><Skeleton height='150px'/><Skeleton height='150px'/></div>
        ) : filtered.length ? (
          <div className={styles.grid}>
            {filtered.map(s => (
              <Card key={s.id} className={styles.sessionCard}>
                <div className={styles.sessionInfo}>
                  <h3>{s.title}</h3>
                  <p>{s.subjectName}</p>
                  <span className={styles.time}>{new Date(s.scheduledAt || s.startTime).toLocaleString()}</span>
                </div>
                <div className={styles.actions}>
                  <Link href={`/sessions/${s.id}`}>
                    <Button variant={(s.status || '').toUpperCase() === 'COMPLETED' ? 'secondary' : 'primary'}>
                      {(s.status || '').toUpperCase() === 'COMPLETED' ? 'View Details' : 'Join Session'}
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState title='No sessions found' description={`No ${tab} sessions available.`} />
        )}
      </div>
    </DashboardLayout>
  );
}
