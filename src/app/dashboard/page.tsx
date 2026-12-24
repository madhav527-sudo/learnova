'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { WelcomeSection } from '@/components/dashboard/WelcomeSection';
import { StatsGrid } from '@/components/dashboard/StatsGrid';
import { SubjectCard } from '@/components/dashboard/SubjectCard';
import { RecommendationCard } from '@/components/dashboard/RecommendationCard';
import { AchievementCard } from '@/components/dashboard/AchievementCard';
import { WeeklyChart } from '@/components/dashboard/WeeklyChart';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import styles from './page.module.css';

function mapRecommendationType(type?: string): 'quiz' | 'reading' | 'video' | 'practice' {
  const lower = (type || '').toLowerCase();
  if (lower.includes('quiz')) return 'quiz';
  if (lower.includes('video') || lower.includes('session')) return 'video';
  if (lower.includes('practice')) return 'practice';
  return 'reading';
}

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/students/dashboard');
        if (!res.ok) throw new Error('Failed to load dashboard data');
        const json = await res.json();
        if (!json.success) throw new Error(json.error || 'Failed to load dashboard data');
        setData(json.data);
      } catch (err: any) {
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <DashboardLayout pageTitle='Dashboard'>
        <div className={styles.container}>
          <Skeleton height='150px' />
          <div className={styles.grid}>
            <Skeleton height='100px' />
            <Skeleton height='100px' />
            <Skeleton height='100px' />
            <Skeleton height='100px' />
          </div>
          <Skeleton height='300px' />
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout pageTitle='Dashboard'>
        <EmptyState title='Error Loading Dashboard' description={error} icon={<span>⚠️</span>} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout pageTitle='Dashboard' userName={data?.user?.name || 'Student'}>
      <div className={styles.container}>
        <WelcomeSection name={data?.user?.name || 'Student'} />
        <StatsGrid stats={data?.stats} />
        
        <div className={styles.mainGrid}>
          <div className={styles.leftCol}>
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>My Subjects</h2>
              {data?.subjects?.length ? (
                <div className={styles.subjectGrid}>
                  {data.subjects.map((sub: any) => (
                    <SubjectCard
                      key={sub.id}
                      id={sub.id}
                      name={sub.name}
                      code={sub.code}
                      teacher={sub.teacherName || 'Faculty'}
                      progress={sub.progressPercent ?? sub.progress ?? 0}
                      topicsCount={sub.topicCount ?? sub.topicsCount ?? 0}
                      color={sub.color}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState title='No subjects yet' description='Enroll in subjects to see them here' />
              )}
            </section>
            
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Weekly Activity</h2>
              <WeeklyChart data={data?.weeklyActivity || []} />
            </section>
          </div>
          
          <div className={styles.rightCol}>
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Recommended</h2>
              <div className={styles.recommendations}>
                {data?.recommendations?.map((rec: any) => (
                  <RecommendationCard
                    key={rec.id}
                    type={mapRecommendationType(rec.type)}
                    title={rec.title}
                    description={rec.description}
                    reason={rec.reason || rec.subjectName || 'Recommended'}
                    onClick={() => router.push('/ai')}
                  />
                ))}
              </div>
            </section>
            
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Recent Achievements</h2>
              <div className={styles.achievements}>
                {data?.achievements?.slice(0, 3).map((ach: any) => (
                  <AchievementCard
                    key={ach.id}
                    name={ach.name}
                    description={ach.description}
                    emoji={ach.icon || ach.emoji || '🏆'}
                    xp={ach.xpReward ?? ach.xp ?? 0}
                    unlocked={Boolean(ach.isUnlocked ?? ach.unlocked)}
                  />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
