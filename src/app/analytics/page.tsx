'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import styles from './page.module.css';

export default function AnalyticsPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/analytics')
      .then(r => r.json())
      .then(d => setData(d.data || d))
      .catch(console.error);
  }, []);

  return (
    <DashboardLayout pageTitle='Analytics'>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Learning Analytics</h1>
          <p>Detailed insights into your learning journey.</p>
        </div>

        {!data ? (
          <Skeleton height='400px' />
        ) : (
          <div className={styles.grid}>
            <Card className={styles.chartCard}>
              <h2>Study Hours (Last 7 Days)</h2>
              <div className={styles.chartWrapper}>
                <ResponsiveContainer width='100%' height='100%'>
                  <LineChart data={data.studyHoursData || data.studyHours || []}>
                    <CartesianGrid strokeDasharray='3 3' stroke='var(--color-border)' />
                    <XAxis dataKey='day' stroke='var(--color-text-muted)' />
                    <YAxis stroke='var(--color-text-muted)' />
                    <Tooltip contentStyle={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '8px' }} />
                    <Line type='monotone' dataKey='hours' stroke='var(--color-primary)' strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className={styles.chartCard}>
              <h2>Quiz Scores</h2>
              <div className={styles.chartWrapper}>
                <ResponsiveContainer width='100%' height='100%'>
                  <BarChart data={data.quizScoresData || data.quizScores || []}>
                    <CartesianGrid strokeDasharray='3 3' stroke='var(--color-border)' />
                    <XAxis dataKey='quiz' stroke='var(--color-text-muted)' />
                    <YAxis stroke='var(--color-text-muted)' />
                    <Tooltip contentStyle={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '8px' }} />
                    <Bar dataKey='score' fill='var(--color-accent)' radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className={styles.chartCard}>
              <h2>Understanding Trend</h2>
              <div className={styles.chartWrapper}>
                <ResponsiveContainer width='100%' height='100%'>
                  <AreaChart data={data.understandingData || data.understanding || []}>
                    <CartesianGrid strokeDasharray='3 3' stroke='var(--color-border)' />
                    <XAxis dataKey='session' stroke='var(--color-text-muted)' />
                    <YAxis stroke='var(--color-text-muted)' />
                    <Tooltip contentStyle={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '8px' }} />
                    <Area type='monotone' dataKey='level' stroke='#10B981' fill='#10B981' fillOpacity={0.2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
