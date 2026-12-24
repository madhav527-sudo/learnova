import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id: subjectId } = await params;
    const userId = (session.user as any).id;
    const profile = await prisma.studentProfile.findUnique({ where: { userId } });

    if (!profile) {
      return NextResponse.json({ success: false, error: 'Profile not found' }, { status: 404 });
    }

    const subject = await prisma.subject.findUnique({ where: { id: subjectId } });
    if (!subject) {
      return NextResponse.json({ success: false, error: 'Subject not found' }, { status: 404 });
    }

    const enrollment = await prisma.enrollment.upsert({
      where: { studentId_subjectId: { studentId: profile.id, subjectId } },
      update: { status: 'ACTIVE' },
      create: { studentId: profile.id, subjectId },
    });

    return NextResponse.json({ success: true, data: enrollment });
  } catch (error) {
    console.error('Enroll error:', error);
    return NextResponse.json({ success: false, error: 'Failed to enroll' }, { status: 500 });
  }
}
