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

    const recs = await prisma.recommendation.findMany({
      where: { studentId: profile.id, isCompleted: false },
      include: { relatedSubject: { select: { name: true } } },
      orderBy: { priority: 'desc' },
      take: 8,
    });

    return NextResponse.json({
      success: true,
      data: recs.map(r => ({
        id: r.id, type: r.type, title: r.title, description: r.description,
        reason: r.reason, priority: r.priority,
        subjectName: r.relatedSubject?.name ?? null, isCompleted: r.isCompleted,
      })),
    });
  } catch (error) {
    console.error('Recommendations error:', error);
    return NextResponse.json({ success: false, error: 'Failed to load recommendations' }, { status: 500 });
  }
}
