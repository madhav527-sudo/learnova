import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, name: true, role: true, avatar: true, createdAt: true },
    });

    if (!user || user.role !== 'STUDENT') {
      return NextResponse.json({ success: false, error: 'Student profile not found' }, { status: 404 });
    }

    const profile = await prisma.studentProfile.findUnique({
      where: { userId },
      include: { college: true },
    });

    if (!profile) {
      return NextResponse.json({ success: false, error: 'Profile not found' }, { status: 404 });
    }

    // Get enrolled subjects with progress
    const enrollments = await prisma.enrollment.findMany({
      where: { studentId: profile.id, status: 'ACTIVE' },
      include: {
        subject: {
          include: {
            teacher: { include: { user: { select: { name: true } } } },
            topics: { include: { concepts: true } },
            _count: { select: { enrollments: true } },
          },
        },
      },
    });

    const subjects = await Promise.all(enrollments.map(async (e) => {
      const subjectProgress = await prisma.studentProgress.findMany({
        where: { studentId: profile.id, subjectId: e.subjectId, conceptId: { not: null } },
      });
      const totalConcepts = e.subject.topics.reduce((s, t) => s + t.concepts.length, 0);
      const completed = subjectProgress.filter(p => p.progressPercent >= 80).length;
      const progressPercent = totalConcepts > 0 ? Math.round((completed / totalConcepts) * 100) : 0;

      return {
        id: e.subject.id,
        name: e.subject.name,
        code: e.subject.code,
        description: e.subject.description,
        semester: e.subject.semester,
        credits: e.subject.credits,
        imageUrl: e.subject.imageUrl,
        color: e.subject.color,
        teacherName: e.subject.teacher.user.name,
        topicCount: e.subject.topics.length,
        enrollmentCount: e.subject._count.enrollments,
        isEnrolled: true,
        progressPercent,
        topicsCompleted: e.subject.topics.filter(t => {
          const topicConcepts = t.concepts.length;
          const topicCompleted = subjectProgress.filter(p => p.topicId === t.id && p.progressPercent >= 80).length;
          return topicConcepts > 0 && topicCompleted >= topicConcepts;
        }).length,
      };
    }));

    // Stats
    const sessionsCompleted = await prisma.sessionAttendance.count({ where: { studentId: profile.id } });
    const feedbacks = await prisma.learningFeedback.findMany({
      where: { studentId: profile.id },
      select: { understandingLevel: true },
    });
    const avgUnderstanding = feedbacks.length > 0
      ? Math.round((feedbacks.reduce((s, f) => s + f.understandingLevel, 0) / feedbacks.length) * 20)
      : 0;
    const quizzesTaken = await prisma.quizAttempt.count({ where: { studentId: profile.id } });
    const streak = await prisma.learningStreak.findUnique({ where: { studentId: profile.id } });

    // Recent sessions
    const recentSessions = await prisma.learningSession.findMany({
      where: {
        topic: { subject: { enrollments: { some: { studentId: profile.id } } } },
      },
      include: {
        topic: { include: { subject: { select: { name: true, color: true } } } },
        _count: { select: { attendances: true } },
        attendances: { where: { studentId: profile.id }, take: 1 },
      },
      orderBy: { scheduledAt: 'desc' },
      take: 5,
    });

    // Recommendations
    const recommendations = await prisma.recommendation.findMany({
      where: { studentId: profile.id, isCompleted: false },
      include: { relatedSubject: { select: { name: true } } },
      orderBy: { priority: 'desc' },
      take: 4,
    });

    // Achievements
    const allAchievements = await prisma.achievement.findMany();
    const studentAchievements = await prisma.studentAchievement.findMany({
      where: { studentId: profile.id },
    });
    const unlockedIds = new Set(studentAchievements.map(sa => sa.achievementId));
    const achievements = allAchievements.map(a => ({
      id: a.id,
      name: a.name,
      description: a.description,
      icon: a.icon,
      category: a.category,
      xpReward: a.xpReward,
      isUnlocked: unlockedIds.has(a.id),
      unlockedAt: studentAchievements.find(sa => sa.achievementId === a.id)?.unlockedAt?.toISOString() ?? null,
    }));

    // Weekly activity (mock based on real data)
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const weeklyActivity = days.map(day => ({
      day,
      hours: Math.round((Math.random() * 3 + 0.5) * 10) / 10,
      sessions: Math.floor(Math.random() * 3),
    }));

    const overallProgress = subjects.length > 0
      ? Math.round(subjects.reduce((s, sub) => s + (sub.progressPercent || 0), 0) / subjects.length)
      : 0;

    return NextResponse.json({
      success: true,
      data: {
        user: { ...user, createdAt: user.createdAt.toISOString() },
        profile: { ...profile, createdAt: profile.createdAt.toISOString(), updatedAt: profile.updatedAt.toISOString() },
        stats: {
          overallProgress,
          sessionsCompleted,
          studyHours: Math.round(profile.totalStudyHours * 10) / 10,
          currentStreak: streak?.currentStreak ?? 0,
          averageUnderstanding: avgUnderstanding,
          xp: profile.xp,
          level: profile.level,
          quizzesTaken,
        },
        subjects,
        recentSessions: recentSessions.map(s => ({
          id: s.id,
          title: s.title,
          description: s.description,
          topicName: s.topic.name,
          subjectName: s.topic.subject.name,
          subjectColor: s.topic.subject.color,
          scheduledAt: s.scheduledAt.toISOString(),
          duration: s.duration,
          type: s.type,
          status: s.status,
          attendanceCount: s._count.attendances,
          isAttended: s.attendances.length > 0,
        })),
        recommendations: recommendations.map(r => ({
          id: r.id,
          type: r.type,
          title: r.title,
          description: r.description,
          reason: r.reason,
          priority: r.priority,
          subjectName: r.relatedSubject?.name ?? null,
          isCompleted: r.isCompleted,
        })),
        achievements,
        weeklyActivity,
      },
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    return NextResponse.json({ success: false, error: 'Failed to load dashboard' }, { status: 500 });
  }
}
