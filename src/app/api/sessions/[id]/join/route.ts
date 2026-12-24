import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id: sessionId } = await params;
    const userId = (session.user as any).id;
    const profile = await prisma.studentProfile.findUnique({ where: { userId } });
    if (!profile) return NextResponse.json({ success: false, error: 'Profile not found' }, { status: 404 });

    await prisma.sessionAttendance.upsert({
      where: { sessionId_studentId: { sessionId, studentId: profile.id } },
      update: { status: 'PRESENT' },
      create: { sessionId, studentId: profile.id, status: 'PRESENT' },
    });

    return NextResponse.json({ success: true, data: { message: 'Joined session' } });
  } catch (error) {
    console.error('Join error:', error);
    return NextResponse.json({ success: false, error: 'Failed to join' }, { status: 500 });
  }
}
