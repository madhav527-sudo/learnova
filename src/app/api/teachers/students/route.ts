import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user || (session.user as any).role !== 'TEACHER') {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
    }
    const teacher = await prisma.teacherProfile.findUnique({ where: { userId: (session.user as any).id } });
    if (!teacher) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });

    const enrollments = await prisma.enrollment.findMany({
      where: { subject: { teacherId: teacher.id } },
      include: {
        student: {
          include: {
            user: { select: { name: true, email: true, avatar: true } },
            streak: true,
          },
        },
        subject: { select: { name: true } },
      },
    });

    const studentMap = new Map<string, any>();
    for (const e of enrollments) {
      if (!studentMap.has(e.studentId)) {
        const feedbacks = await prisma.learningFeedback.findMany({
          where: { studentId: e.studentId },
          select: { understandingLevel: true },
        });
        const avg = feedbacks.length > 0 ? Math.round((feedbacks.reduce((s, f) => s + f.understandingLevel, 0) / feedbacks.length) * 20) : 0;

        studentMap.set(e.studentId, {
          id: e.studentId,
          name: e.student.user.name,
          email: e.student.user.email,
          avatar: e.student.user.avatar,
          xp: e.student.xp,
          level: e.student.level,
          streak: e.student.streak?.currentStreak ?? 0,
          subjects: [],
          avgUnderstanding: avg,
        });
      }
      studentMap.get(e.studentId).subjects.push(e.subject.name);
    }

    return NextResponse.json({ success: true, data: Array.from(studentMap.values()) });
  } catch (error) {
    console.error('Teacher students error:', error);
    return NextResponse.json({ success: false, error: 'Failed' }, { status: 500 });
  }
}
