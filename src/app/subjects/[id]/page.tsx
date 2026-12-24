'use client';
import { use, useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { ConceptCard } from '@/components/learning/ConceptCard';
import styles from './page.module.css';

export default function SubjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch(`/api/subjects/${id}`)
      .then(r => r.json())
      .then(d => setData(d.data || d))
      .catch(console.error);
  }, [id]);

  if (!data) {
    return (
      <DashboardLayout pageTitle='Subject'>
        <Skeleton height='400px' />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout pageTitle={data.name || 'Subject'}>
      <div className={styles.container}>
        <div className={styles.hero} style={{ borderColor: data.color || 'var(--color-primary)' }}>
          <h1>{data.name}</h1>
          <p>{data.description}</p>
        </div>
        <div className={styles.content}>
          <div className={styles.topics}>
            <h2>Topics & Concepts</h2>
            {data.topics?.map((topic: any) => (
              <Card key={topic.id} className={styles.topicCard}>
                <h3>{topic.name}</h3>
                <div className={styles.conceptGrid}>
                  {topic.concepts?.map((c: any) => (
                    <ConceptCard
                      key={c.id}
                      name={c.name}
                      description={c.description || ''}
                      isCompleted={Boolean(c.isCompleted)}
                      understanding={c.understandingLevel ?? c.understanding ?? 0}
                    />
                  ))}
                </div>
              </Card>
            ))}
          </div>
          <div className={styles.sidebar}>
            <Card className={styles.resources}>
              <h2>Resources</h2>
              <ul>
                {data.resources?.map((r: any) => (
                  <li key={r.id}>
                    {r.url ? (
                      <a href={r.url} target='_blank' rel='noreferrer'>{r.title}</a>
                    ) : (
                      <span>{r.title}</span>
                    )}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
