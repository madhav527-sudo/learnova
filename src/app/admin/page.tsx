'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatsGrid } from '@/components/dashboard/StatsGrid';
import { Skeleton } from '@/components/ui/Skeleton';
import { Card } from '@/components/ui/Card';
import styles from './page.module.css';

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);
  
  useEffect(() => {
    fetch('/api/admin/dashboard').then(r => r.json()).then(d => setData(d.data || d)).catch(console.error);
  }, []);

  return (
    <DashboardLayout role='admin' pageTitle='Admin Dashboard'>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Platform Administration</h1>
          <p>System overview and key metrics.</p>
        </div>
        
        {!data ? <Skeleton height='200px' /> : (
          <>
            <StatsGrid stats={data.stats} />
            <div className={styles.grid}>
              <Card className={styles.chartCard}>
                <h2>User Growth</h2>
                <div className={styles.placeholderChart}>Chart Placeholder</div>
              </Card>
              <Card className={styles.chartCard}>
                <h2>Popular Subjects</h2>
                <div className={styles.placeholderChart}>Chart Placeholder</div>
              </Card>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
