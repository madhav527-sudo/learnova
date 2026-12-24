import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');

    const sessions = await prisma.learningSession.findMany({
      where: status && status !== 'ALL' ? { status } : {},
      include: {
        topic: { include: { subject: { select: { name: true, color: true } } } },
        _count: { select: { attendances: true } },
      },
      orderBy: { scheduledAt: 'desc' },
      take: 50,
    });

    const userId = (session.user as any).id;
    const profile = await prisma.studentProfile.findUnique({ where: { userId } });

    let attendedIds = new Set<string>();
    if (profile) {
      const attendances = await prisma.sessionAttendance.findMany({
        where: { studentId: profile.id },
        select: { sessionId: true },
      });
      attendedIds = new Set(attendances.map(a => a.sessionId));
    }

    const data = sessions.map(s => ({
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
      isAttended: attendedIds.has(s.id),
    }));

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Sessions error:', error);
    return NextResponse.json({ success: false, error: 'Failed to load sessions' }, { status: 500 });
  }
}
