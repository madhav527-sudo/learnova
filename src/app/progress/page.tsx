'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Skeleton } from '@/components/ui/Skeleton';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import styles from './page.module.css';

export default function ProgressPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/progress')
      .then(r => r.json())
      .then(d => setData(d.data || d))
      .catch(console.error);
  }, []);

  const COLORS = ['#2563EB', '#10B981', '#F59E0B', '#EF4444'];
  const overall = data?.overallPercent ?? data?.overallProgress ?? 0;
  const subjects = data?.subjectProgress ?? data?.subjects ?? [];

  return (
    <DashboardLayout pageTitle='My Progress'>
      <div className={styles.container}>
        <h1>My Progress</h1>
        {!data ? (
          <Skeleton height='400px' />
        ) : (
          <div className={styles.content}>
            <div className={styles.topRow}>
              <Card className={styles.overall}>
                <h2>Overall Mastery</h2>
                <ProgressBar value={overall} size='lg' color='var(--color-primary)' />
                <p className={styles.statText}>{overall}% Complete</p>
              </Card>
              <Card className={styles.chartCard}>
                <h2>Concept Mastery Distribution</h2>
                <div style={{ width: '100%', height: '200px' }}>
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Mastered', value: Math.max(1, overall) },
                          { name: 'In Progress', value: Math.max(1, 100 - overall) },
                        ]}
                        cx='50%'
                        cy='50%'
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey='value'
                      >
                        {COLORS.slice(0, 2).map((color, index) => (
                          <Cell key={`cell-${index}`} fill={color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          background: 'var(--color-surface)',
                          border: '1px solid var(--color-border)',
                          borderRadius: '8px',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>

            <div className={styles.subjects}>
              {subjects.map((sub: any) => (
                <Card key={sub.subjectId || sub.id} className={styles.subjectCard}>
                  <h3>{sub.subjectName || sub.name}</h3>
                  <ProgressBar
                    value={sub.progressPercent ?? sub.progress ?? 0}
                    color={sub.color || 'var(--color-accent)'}
                    showText
                  />
                  <div className={styles.concepts}>
                    <div className={styles.conceptRow}>
                      <span>Topics completed</span>
                      <span className={styles.conceptLevel}>
                        {sub.topicsCompleted ?? 0}/{sub.totalTopics ?? 0}
                      </span>
                    </div>
                    <div className={styles.conceptRow}>
                      <span>Concepts mastered</span>
                      <span className={styles.conceptLevel}>
                        {sub.conceptsCompleted ?? 0}/{sub.totalConcepts ?? 0}
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
