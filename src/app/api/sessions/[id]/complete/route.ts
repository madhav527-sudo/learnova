import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { onSessionComplete } from '@/services/progress.service';
import { checkAndUnlockAchievements } from '@/services/achievement.service';
import { generateRecommendations } from '@/services/recommendation.service';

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

    // Run the full completion chain
    const result = await onSessionComplete(profile.id, sessionId);

    // Check achievements
    const newAchievements = await checkAndUnlockAchievements(profile.id);

    // Regenerate recommendations
    await generateRecommendations(profile.id);

    return NextResponse.json({
      success: true,
      data: {
        message: 'Session completed!',
        xpEarned: result?.xpEarned ?? 0,
        newAchievements,
      },
    });
  } catch (error) {
    console.error('Complete error:', error);
    return NextResponse.json({ success: false, error: 'Failed to complete session' }, { status: 500 });
  }
}
