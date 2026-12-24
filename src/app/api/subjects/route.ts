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
    const semester = searchParams.get('semester');
    const search = searchParams.get('search');

    const userId = (session.user as any).id;
    const profile = await prisma.studentProfile.findUnique({ where: { userId } });

    const subjects = await prisma.subject.findMany({
      where: {
        ...(semester ? { semester: parseInt(semester) } : {}),
        ...(search ? { name: { contains: search } } : {}),
      },
      include: {
        teacher: { include: { user: { select: { name: true } } } },
        topics: { include: { concepts: { select: { id: true } } } },
        _count: { select: { enrollments: true } },
        ...(profile ? { enrollments: { where: { studentId: profile.id }, take: 1 } } : {}),
      },
      orderBy: { name: 'asc' },
    });

    const progressRecords = profile
      ? await prisma.studentProgress.findMany({
          where: { studentId: profile.id, conceptId: { not: null } },
          select: { subjectId: true, progressPercent: true },
        })
      : [];

    const data = subjects.map(s => {
      const totalConcepts = s.topics.reduce((sum, t) => sum + t.concepts.length, 0);
      const completed = progressRecords.filter(
        p => p.subjectId === s.id && p.progressPercent >= 80
      ).length;
      const progressPercent = totalConcepts > 0 ? Math.round((completed / totalConcepts) * 100) : 0;

      return {
        id: s.id,
        name: s.name,
        code: s.code,
        description: s.description,
        semester: s.semester,
        credits: s.credits,
        imageUrl: s.imageUrl,
        color: s.color,
        teacherName: s.teacher.user.name,
        topicCount: s.topics.length,
        enrollmentCount: s._count.enrollments,
        isEnrolled: (s as any).enrollments?.length > 0,
        progressPercent,
      };
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Subjects error:', error);
    return NextResponse.json({ success: false, error: 'Failed to load subjects' }, { status: 500 });
  }
}
