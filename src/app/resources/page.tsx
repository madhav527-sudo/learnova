'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import styles from './page.module.css';

export default function ResourcesPage() {
  const [resources, setResources] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/resources')
      .then(r => r.json())
      .then(d => {
        setResources(Array.isArray(d.data) ? d.data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = resources.filter(
    r =>
      r.title?.toLowerCase().includes(search.toLowerCase()) ||
      r.subjectName?.toLowerCase().includes(search.toLowerCase())
  );

  const getTypeIcon = (type?: string) => {
    const t = (type || '').toUpperCase();
    if (t === 'PDF') return '📄';
    if (t === 'VIDEO') return '🎥';
    if (t === 'NOTE') return '📝';
    if (t === 'SLIDE') return '📊';
    return '🔗';
  };

  return (
    <DashboardLayout pageTitle='Resources'>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Learning Resources</h1>
          <div className={styles.search}>
            <Input
              placeholder='Search resources...'
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className={styles.grid}>
            <Skeleton height='150px' />
            <Skeleton height='150px' />
          </div>
        ) : filtered.length ? (
          <div className={styles.grid}>
            {filtered.map(r => (
              <Card key={r.id} className={styles.resourceCard}>
                <div className={styles.typeIcon}>{getTypeIcon(r.type)}</div>
                <div className={styles.info}>
                  <h3>{r.title}</h3>
                  <p>{r.subjectName}</p>
                  {r.url ? (
                    <a href={r.url} target='_blank' rel='noreferrer' className={styles.link}>
                      Open Resource
                    </a>
                  ) : (
                    <span className={styles.link}>Study Note</span>
                  )}
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState title='No resources found' description='Try adjusting your search.' />
        )}
      </div>
    </DashboardLayout>
  );
}
