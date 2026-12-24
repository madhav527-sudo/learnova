import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    if ((session.user as any).role !== 'TEACHER') return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });

    const userId = (session.user as any).id;
    const teacher = await prisma.teacherProfile.findUnique({ where: { userId } });
    if (!teacher) return NextResponse.json({ success: false, error: 'Teacher not found' }, { status: 404 });

    const subjects = await prisma.subject.findMany({
      where: { teacherId: teacher.id },
      include: {
        _count: { select: { enrollments: true, topics: true } },
        topics: { include: { sessions: true } },
      },
    });

    const totalStudents = await prisma.enrollment.count({
      where: { subject: { teacherId: teacher.id } },
    });

    const totalSessions = subjects.reduce((s, sub) =>
      s + sub.topics.reduce((ts, t) => ts + t.sessions.length, 0), 0);

    const attendances = await prisma.sessionAttendance.findMany({
      where: { session: { topic: { subject: { teacherId: teacher.id } } } },
    });

    const feedbacks = await prisma.learningFeedback.findMany({
      where: { concept: { topic: { subject: { teacherId: teacher.id } } } },
      include: {
        student: { include: { user: { select: { name: true } } } },
        concept: { select: { name: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 10,
    });

    const avgAttendance = totalSessions > 0 ? Math.round((attendances.length / (totalSessions * (totalStudents || 1))) * 100) : 0;
    const avgUnderstanding = feedbacks.length > 0
      ? Math.round((feedbacks.reduce((s, f) => s + f.understandingLevel, 0) / feedbacks.length) * 20) : 0;

    const upcomingSessions = await prisma.learningSession.findMany({
      where: { topic: { subject: { teacherId: teacher.id } }, status: 'UPCOMING' },
      include: { topic: { include: { subject: { select: { name: true, color: true } } } } },
      orderBy: { scheduledAt: 'asc' },
      take: 5,
    });

    return NextResponse.json({
      success: true,
      data: {
        totalStudents,
        activeStudents: Math.round(totalStudents * 0.7),
        totalSessions,
        avgAttendance: Math.min(avgAttendance, 100),
        avgUnderstanding,
        subjects: subjects.map(s => ({
          id: s.id, name: s.name, code: s.code, color: s.color,
          enrollments: s._count.enrollments, topics: s._count.topics,
          sessions: s.topics.reduce((ts, t) => ts + t.sessions.length, 0),
        })),
        recentFeedback: feedbacks.map(f => ({
          studentName: f.student.user.name, conceptName: f.concept?.name ?? 'General',
          understandingLevel: f.understandingLevel, notes: f.notes,
          createdAt: f.createdAt.toISOString(),
        })),
        upcomingSessions: upcomingSessions.map(s => ({
          id: s.id, title: s.title, topicName: s.topic.name,
          subjectName: s.topic.subject.name, subjectColor: s.topic.subject.color,
          scheduledAt: s.scheduledAt.toISOString(), duration: s.duration,
          type: s.type, status: s.status,
        })),
      },
    });
  } catch (error) {
    console.error('Teacher dashboard error:', error);
    return NextResponse.json({ success: false, error: 'Failed to load dashboard' }, { status: 500 });
  }
}
