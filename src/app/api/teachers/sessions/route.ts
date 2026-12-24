import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { sessionCreateSchema } from '@/lib/validators';

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user || (session.user as any).role !== 'TEACHER') {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
    }
    const teacher = await prisma.teacherProfile.findUnique({ where: { userId: (session.user as any).id } });
    if (!teacher) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });

    const sessions = await prisma.learningSession.findMany({
      where: { topic: { subject: { teacherId: teacher.id } } },
      include: {
        topic: { include: { subject: { select: { name: true, color: true } } } },
        _count: { select: { attendances: true } },
      },
      orderBy: { scheduledAt: 'desc' },
    });

    return NextResponse.json({ success: true, data: sessions.map(s => ({
      id: s.id, title: s.title, description: s.description, topicName: s.topic.name,
      subjectName: s.topic.subject.name, subjectColor: s.topic.subject.color,
      scheduledAt: s.scheduledAt.toISOString(), duration: s.duration,
      type: s.type, status: s.status, attendanceCount: s._count.attendances,
    })) });
  } catch (error) {
    console.error('Teacher sessions error:', error);
    return NextResponse.json({ success: false, error: 'Failed' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user || (session.user as any).role !== 'TEACHER') {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const parsed = sessionCreateSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ success: false, error: parsed.error.errors[0]?.message }, { status: 400 });

    const newSession = await prisma.learningSession.create({ data: parsed.data });
    return NextResponse.json({ success: true, data: newSession }, { status: 201 });
  } catch (error) {
    console.error('Create session error:', error);
    return NextResponse.json({ success: false, error: 'Failed to create session' }, { status: 500 });
  }
}
