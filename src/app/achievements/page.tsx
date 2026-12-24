'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Skeleton } from '@/components/ui/Skeleton';
import { AchievementCard } from '@/components/dashboard/AchievementCard';
import styles from './page.module.css';

export default function AchievementsPage() {
  const [achievements, setAchievements] = useState<any[] | null>(null);
  const [stats, setStats] = useState({ xp: 0, level: 1, streak: 0, nextLevelXp: 500 });

  useEffect(() => {
    Promise.all([
      fetch('/api/achievements').then(r => r.json()).catch(() => ({ data: [] })),
      fetch('/api/progress').then(r => r.json()).catch(() => ({ data: null })),
    ]).then(([achRes, progRes]) => {
      const list = Array.isArray(achRes.data) ? achRes.data : achRes.data?.achievements || [];
      setAchievements(list);
      const p = progRes?.data;
      if (p) {
        const level = p.level ?? 1;
        setStats({
          xp: p.xp ?? 0,
          level,
          streak: p.currentStreak ?? 0,
          nextLevelXp: level * 500,
        });
      }
    });
  }, []);

  const progressValue = stats.nextLevelXp > 0
    ? Math.min(100, Math.round((stats.xp / stats.nextLevelXp) * 100))
    : 0;

  return (
    <DashboardLayout pageTitle='Achievements'>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>My Achievements</h1>
        </div>

        {!achievements ? (
          <Skeleton height='400px' />
        ) : (
          <>
            <div className={styles.statsPanel}>
              <Card className={styles.levelCard}>
                <div className={styles.levelInfo}>
                  <div className={styles.levelCircle}>
                    <span>Lvl</span>
                    <h2>{stats.level}</h2>
                  </div>
                  <div className={styles.xpInfo}>
                    <h3>{stats.xp} XP</h3>
                    <p>{Math.max(0, stats.nextLevelXp - stats.xp)} XP to next level</p>
                  </div>
                </div>
                <ProgressBar value={progressValue} size='lg' color='var(--color-primary)' />
              </Card>

              <Card className={styles.streakCard}>
                <div className={styles.streakIcon}>🔥</div>
                <div className={styles.streakText}>
                  <h3>{stats.streak} Day Streak</h3>
                  <p>Keep it up!</p>
                </div>
              </Card>
            </div>

            <div className={styles.grid}>
              {achievements.map((ach: any) => (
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
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
