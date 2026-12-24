import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    const learningSession = await prisma.learningSession.findUnique({
      where: { id },
      include: {
        topic: {
          include: {
            subject: { select: { name: true, color: true, id: true } },
            concepts: { orderBy: { order: 'asc' } },
          },
        },
        _count: { select: { attendances: true } },
      },
    });

    if (!learningSession) {
      return NextResponse.json({ success: false, error: 'Session not found' }, { status: 404 });
    }

    const userId = (session.user as any).id;
    const profile = await prisma.studentProfile.findUnique({ where: { userId } });

    let conceptProgress: Record<string, boolean> = {};
    let isAttended = false;
    if (profile) {
      const progress = await prisma.sessionProgress.findMany({
        where: { sessionId: id, studentId: profile.id },
      });
      progress.forEach(p => { if (p.conceptId) conceptProgress[p.conceptId] = p.completed; });

      const attendance = await prisma.sessionAttendance.findFirst({
        where: { sessionId: id, studentId: profile.id },
      });
      isAttended = !!attendance;
    }

    return NextResponse.json({
      success: true,
      data: {
        id: learningSession.id,
        title: learningSession.title,
        description: learningSession.description,
        topicName: learningSession.topic.name,
        topicId: learningSession.topic.id,
        subjectName: learningSession.topic.subject.name,
        subjectColor: learningSession.topic.subject.color,
        scheduledAt: learningSession.scheduledAt.toISOString(),
        duration: learningSession.duration,
        type: learningSession.type,
        status: learningSession.status,
        meetingUrl: learningSession.meetingUrl,
        attendanceCount: learningSession._count.attendances,
        isAttended,
        concepts: learningSession.topic.concepts.map(c => ({
          id: c.id,
          name: c.name,
          description: c.description,
          order: c.order,
          isCompleted: conceptProgress[c.id] ?? false,
        })),
      },
    });
  } catch (error) {
    console.error('Session detail error:', error);
    return NextResponse.json({ success: false, error: 'Failed to load session' }, { status: 500 });
  }
}
