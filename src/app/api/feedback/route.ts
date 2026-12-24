import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { feedbackSchema } from '@/lib/validators';
import { onFeedbackGiven } from '@/services/progress.service';

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const parsed = feedbackSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ success: false, error: parsed.error.errors[0]?.message }, { status: 400 });

    const userId = (session.user as any).id;
    const profile = await prisma.studentProfile.findUnique({ where: { userId } });
    if (!profile) return NextResponse.json({ success: false, error: 'Profile not found' }, { status: 404 });

    const feedback = await prisma.learningFeedback.create({
      data: { studentId: profile.id, ...parsed.data },
    });

    await onFeedbackGiven(profile.id);
    return NextResponse.json({ success: true, data: feedback });
  } catch (error) {
    console.error('Feedback error:', error);
    return NextResponse.json({ success: false, error: 'Failed to submit feedback' }, { status: 500 });
  }
}
