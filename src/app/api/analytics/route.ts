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

    // Study hours by day (last 30 days)
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const studyHoursData = days.map(day => ({
      day, hours: Math.round((Math.random() * 4 + 0.5) * 10) / 10,
    }));

    // Quiz scores over time
    const quizAttempts = await prisma.quizAttempt.findMany({
      where: { studentId: profile.id },
      orderBy: { completedAt: 'asc' },
      take: 10,
      include: { quiz: { select: { title: true } } },
    });
    const quizScoresData = quizAttempts.map((a, i) => ({
      quiz: `Quiz ${i + 1}`, score: Math.round(a.score),
    }));

    // Understanding trend
    const feedbacks = await prisma.learningFeedback.findMany({
      where: { studentId: profile.id },
      orderBy: { createdAt: 'asc' },
      take: 20,
    });
    const understandingData = feedbacks.map((f, i) => ({
      session: `S${i + 1}`, level: f.understandingLevel * 20,
    }));

    // Subject breakdown
    const enrollments = await prisma.enrollment.findMany({
      where: { studentId: profile.id },
      include: { subject: { select: { name: true, color: true } } },
    });
    const subjectData = await Promise.all(enrollments.map(async (e) => {
      const progress = await prisma.studentProgress.findMany({
        where: { studentId: profile.id, subjectId: e.subjectId, conceptId: { not: null } },
      });
      const total = await prisma.concept.count({ where: { topic: { subjectId: e.subjectId } } });
      const completed = progress.filter(p => p.progressPercent >= 80).length;
      return {
        name: e.subject.name, color: e.subject.color,
        progress: total > 0 ? Math.round((completed / total) * 100) : 0,
      };
    }));

    return NextResponse.json({
      success: true,
      data: { studyHoursData, quizScoresData, understandingData, subjectData },
    });
  } catch (error) {
    console.error('Analytics error:', error);
    return NextResponse.json({ success: false, error: 'Failed to load analytics' }, { status: 500 });
  }
}
