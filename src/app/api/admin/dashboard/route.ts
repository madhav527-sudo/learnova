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

    const [
      totalUsers,
      totalStudents,
      totalTeachers,
      totalSubjects,
      totalSessions,
      attendances,
      feedbacks,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { role: 'STUDENT' } }),
      prisma.user.count({ where: { role: 'TEACHER' } }),
      prisma.subject.count(),
      prisma.learningSession.count(),
      prisma.sessionAttendance.count(),
      prisma.learningFeedback.findMany({ select: { understandingLevel: true } }),
    ]);

    const avgAttendance =
      totalSessions > 0 && totalStudents > 0
        ? Math.min(100, Math.round((attendances / (totalSessions * totalStudents)) * 100))
        : 0;
    const avgUnderstanding =
      feedbacks.length > 0
        ? Math.round(
            (feedbacks.reduce((sum, f) => sum + f.understandingLevel, 0) / feedbacks.length) * 20
          )
        : 0;

    return NextResponse.json({
      success: true,
      data: {
        stats: {
          totalUsers,
          totalStudents,
          totalTeachers,
          totalSubjects,
          totalSessions,
          avgAttendance,
          avgUnderstanding,
        },
      },
    });
  } catch (error) {
    console.error('Admin dashboard error:', error);
    return NextResponse.json({ success: false, error: 'Failed to load admin dashboard' }, { status: 500 });
  }
}
