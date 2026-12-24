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
    const userId = (session.user as any).id;
    const profile = await prisma.studentProfile.findUnique({ where: { userId } });

    const subject = await prisma.subject.findUnique({
      where: { id },
      include: {
        teacher: { include: { user: { select: { name: true } } } },
        topics: {
          include: {
            concepts: { orderBy: { order: 'asc' } },
            sessions: { orderBy: { scheduledAt: 'desc' }, take: 3 },
          },
          orderBy: { order: 'asc' },
        },
        resources: { orderBy: { createdAt: 'desc' } },
        quizzes: {
          where: { isPublished: true },
          include: { _count: { select: { questions: true } } },
        },
        _count: { select: { enrollments: true } },
      },
    });

    if (!subject) {
      return NextResponse.json({ success: false, error: 'Subject not found' }, { status: 404 });
    }

    // Get student progress for concepts
    let conceptProgress: Record<string, number> = {};
    let isEnrolled = false;
    if (profile) {
      const progress = await prisma.studentProgress.findMany({
        where: { studentId: profile.id, subjectId: id },
      });
      progress.forEach(p => {
        if (p.conceptId) conceptProgress[p.conceptId] = p.progressPercent;
      });

      const enrollment = await prisma.enrollment.findUnique({
        where: { studentId_subjectId: { studentId: profile.id, subjectId: id } },
      });
      isEnrolled = !!enrollment;
    }

    const data = {
      id: subject.id,
      name: subject.name,
      code: subject.code,
      description: subject.description,
      semester: subject.semester,
      credits: subject.credits,
      imageUrl: subject.imageUrl,
      color: subject.color,
      teacherName: subject.teacher.user.name,
      topicCount: subject.topics.length,
      enrollmentCount: subject._count.enrollments,
      isEnrolled,
      topics: subject.topics.map(t => ({
        id: t.id,
        name: t.name,
        description: t.description,
        order: t.order,
        concepts: t.concepts.map(c => ({
          id: c.id,
          name: c.name,
          description: c.description,
          order: c.order,
          isCompleted: (conceptProgress[c.id] ?? 0) >= 80,
          understandingLevel: Math.ceil((conceptProgress[c.id] ?? 0) / 20),
        })),
        sessions: t.sessions.map(s => ({
          id: s.id,
          title: s.title,
          scheduledAt: s.scheduledAt.toISOString(),
          status: s.status,
          type: s.type,
          duration: s.duration,
        })),
      })),
      resources: subject.resources.map(r => ({
        id: r.id,
        title: r.title,
        type: r.type,
        url: r.url,
        subjectName: subject.name,
        topicName: null,
        createdAt: r.createdAt.toISOString(),
      })),
      quizzes: subject.quizzes.map(q => ({
        id: q.id,
        title: q.title,
        description: q.description,
        subjectName: subject.name,
        questionCount: q._count.questions,
        timeLimit: q.timeLimit,
        passingScore: q.passingScore,
      })),
    };

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Subject detail error:', error);
    return NextResponse.json({ success: false, error: 'Failed to load subject' }, { status: 500 });
  }
}
