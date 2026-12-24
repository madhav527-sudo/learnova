'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import styles from './page.module.css';

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/admin/analytics').then(r => r.json()).then(d => setData(d.data || d)).catch(console.error);
  }, []);

  return (
    <DashboardLayout role='admin' pageTitle='Platform Analytics'>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Platform Analytics</h1>
        </div>
        {!data ? <Skeleton height='400px' /> : (
          <div className={styles.grid}>
            <Card className={styles.chartCard}>
              <h2>Platform Engagement (Daily Active Users)</h2>
              <div className={styles.chartWrapper}>
                <ResponsiveContainer width='100%' height='100%'>
                  <LineChart data={data.engagement}>
                    <CartesianGrid strokeDasharray='3 3' stroke='var(--color-border)' />
                    <XAxis dataKey='date' stroke='var(--color-text-muted)' />
                    <YAxis stroke='var(--color-text-muted)' />
                    <Tooltip contentStyle={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '8px' }} />
                    <Line type='monotone' dataKey='users' stroke='var(--color-primary)' strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
