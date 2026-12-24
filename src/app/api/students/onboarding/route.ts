import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { onboardingSchema } from '@/lib/validators';

export async function PUT(request: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const body = await request.json();
    const parsed = onboardingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ success: false, error: parsed.error.errors[0]?.message }, { status: 400 });
    }

    const { year, semester, collegeId, subjectIds } = parsed.data;

    const profile = await prisma.studentProfile.findUnique({ where: { userId } });
    if (!profile) {
      return NextResponse.json({ success: false, error: 'Profile not found' }, { status: 404 });
    }

    // Update profile
    await prisma.studentProfile.update({
      where: { userId },
      data: { year, semester, collegeId, onboardingComplete: true },
    });

    // Enroll in selected subjects
    for (const subjectId of subjectIds) {
      await prisma.enrollment.upsert({
        where: { studentId_subjectId: { studentId: profile.id, subjectId } },
        update: {},
        create: { studentId: profile.id, subjectId },
      });
    }

    return NextResponse.json({ success: true, data: { message: 'Onboarding complete!' } });
  } catch (error) {
    console.error('Onboarding error:', error);
    return NextResponse.json({ success: false, error: 'Failed to complete onboarding' }, { status: 500 });
  }
}
