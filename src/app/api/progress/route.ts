import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const userId = (session.user as any).id;
    const profile = await prisma.studentProfile.findUnique({ where: { userId } });
    if (!profile) return NextResponse.json({ success: false, error: 'Profile not found' }, { status: 404 });

    const enrollments = await prisma.enrollment.findMany({
      where: { studentId: profile.id, status: 'ACTIVE' },
      include: {
        subject: { include: { topics: { include: { concepts: true } } } },
      },
    });

    const streak = await prisma.learningStreak.findUnique({ where: { studentId: profile.id } });
    const sessionsCompleted = await prisma.sessionAttendance.count({ where: { studentId: profile.id } });
    const totalSessions = await prisma.learningSession.count();
    const feedbacks = await prisma.learningFeedback.findMany({ where: { studentId: profile.id }, select: { understandingLevel: true } });
    const avgUnderstanding = feedbacks.length > 0 ? feedbacks.reduce((s, f) => s + f.understandingLevel, 0) / feedbacks.length : 0;

    const subjectProgress = await Promise.all(enrollments.map(async (e) => {
      const progress = await prisma.studentProgress.findMany({
        where: { studentId: profile.id, subjectId: e.subjectId, conceptId: { not: null } },
      });
      const totalConcepts = e.subject.topics.reduce((s, t) => s + t.concepts.length, 0);
      const completed = progress.filter(p => p.progressPercent >= 80).length;

      return {
        subjectId: e.subjectId,
        subjectName: e.subject.name,
        subjectCode: e.subject.code,
        color: e.subject.color,
        progressPercent: totalConcepts > 0 ? Math.round((completed / totalConcepts) * 100) : 0,
        topicsCompleted: e.subject.topics.filter(t => {
          const tc = t.concepts.length;
          const tp = progress.filter(p => p.topicId === t.id && p.progressPercent >= 80).length;
          return tc > 0 && tp >= tc;
        }).length,
        totalTopics: e.subject.topics.length,
        conceptsCompleted: completed,
        totalConcepts,
      };
    }));

    const overallPercent = subjectProgress.length > 0
      ? Math.round(subjectProgress.reduce((s, sp) => s + sp.progressPercent, 0) / subjectProgress.length) : 0;

    return NextResponse.json({
      success: true,
      data: {
        overallPercent,
        sessionsCompleted,
        totalSessions,
        studyHours: Math.round(profile.totalStudyHours * 10) / 10,
        currentStreak: streak?.currentStreak ?? 0,
        longestStreak: streak?.longestStreak ?? 0,
        averageUnderstanding: Math.round(avgUnderstanding * 20),
        xp: profile.xp,
        level: profile.level,
        subjectProgress,
      },
    });
  } catch (error) {
    console.error('Progress error:', error);
    return NextResponse.json({ success: false, error: 'Failed to load progress' }, { status: 500 });
  }
}
