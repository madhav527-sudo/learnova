import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    if ((session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
    }

    const subjects = await prisma.subject.findMany({
      include: {
        teacher: { include: { user: { select: { name: true } } } },
        _count: { select: { enrollments: true, topics: true } },
      },
      orderBy: { code: 'asc' },
    });

    return NextResponse.json({
      success: true,
      data: subjects.map(s => ({
        id: s.id,
        name: s.name,
        code: s.code,
        semester: s.semester,
        credits: s.credits,
        teacherName: s.teacher.user.name,
        enrollments: s._count.enrollments,
        topics: s._count.topics,
      })),
    });
  } catch (error) {
    console.error('Admin subjects error:', error);
    return NextResponse.json({ success: false, error: 'Failed to load admin subjects' }, { status: 500 });
  }
}
