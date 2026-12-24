import React from 'react';
import styles from './StatsGrid.module.css';
import { StatCard } from '../ui/StatCard';
import { BookOpen, Target, Clock, Zap } from 'lucide-react';

export interface StatItem {
  label: string;
  value: string | number;
  change?: number;
  trend?: 'up' | 'down' | 'neutral';
}

export interface StatsGridProps {
  stats?: {
    subjectsCompleted?: number;
    subjectsTotal?: number;
    averageScore?: number;
    hoursSpent?: number;
    currentStreak?: number;
    overallProgress?: number;
    sessionsCompleted?: number;
    studyHours?: number;
    averageUnderstanding?: number;
    xp?: number;
    level?: number;
    totalStudents?: number;
    totalUsers?: number;
    totalSubjects?: number;
    totalSessions?: number;
    avgAttendance?: number;
    avgUnderstanding?: number;
  } | StatItem[];
}

export const StatsGrid: React.FC<StatsGridProps> = ({ stats }) => {
  if (Array.isArray(stats)) {
    const icons = [<BookOpen key="b" />, <Target key="t" />, <Clock key="c" />, <Zap key="z" />];
    return (
      <div className={styles.grid}>
        {stats.slice(0, 4).map((item, i) => (
          <StatCard
            key={item.label}
            icon={icons[i % icons.length]}
            label={item.label}
            value={String(item.value)}
            change={item.change}
            trend={item.trend}
          />
        ))}
      </div>
    );
  }

  const s = stats || {};
  const isAdminOrTeacher = s.totalStudents !== undefined || s.totalUsers !== undefined;

  if (isAdminOrTeacher) {
    return (
      <div className={styles.grid}>
        <StatCard
          icon={<BookOpen />}
          label={s.totalUsers !== undefined ? 'Total Users' : 'Total Students'}
          value={String(s.totalUsers ?? s.totalStudents ?? 0)}
        />
        <StatCard
          icon={<Target />}
          label="Avg Understanding"
          value={`${s.avgUnderstanding ?? 0}%`}
          trend="up"
        />
        <StatCard
          icon={<Clock />}
          label="Total Sessions"
          value={String(s.totalSessions ?? 0)}
        />
        <StatCard
          icon={<Zap />}
          label="Avg Attendance"
          value={`${s.avgAttendance ?? 0}%`}
          trend="up"
        />
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      <StatCard
        icon={<BookOpen />}
        label={s.overallProgress !== undefined ? 'Overall Progress' : 'Subjects Progress'}
        value={
          s.overallProgress !== undefined
            ? `${s.overallProgress}%`
            : `${s.subjectsCompleted ?? 0}/${s.subjectsTotal ?? 0}`
        }
      />
      <StatCard
        icon={<Target />}
        label={s.averageUnderstanding !== undefined ? 'Understanding' : 'Average Score'}
        value={`${s.averageUnderstanding ?? s.averageScore ?? 0}%`}
        change={2.5}
        trend="up"
      />
      <StatCard
        icon={<Clock />}
        label="Hours Spent"
        value={`${s.studyHours ?? s.hoursSpent ?? 0}h`}
      />
      <StatCard
        icon={<Zap />}
        label="Current Streak"
        value={`${s.currentStreak ?? 0} Days`}
        change={1}
        trend="up"
      />
    </div>
  );
};
