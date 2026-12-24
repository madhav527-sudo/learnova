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

    const all = await prisma.achievement.findMany({ orderBy: { category: 'asc' } });
    const unlocked = await prisma.studentAchievement.findMany({ where: { studentId: profile.id } });
    const unlockedMap = new Map(unlocked.map(u => [u.achievementId, u.unlockedAt]));

    const data = all.map(a => ({
      id: a.id, name: a.name, description: a.description, icon: a.icon,
      category: a.category, xpReward: a.xpReward,
      isUnlocked: unlockedMap.has(a.id),
      unlockedAt: unlockedMap.get(a.id)?.toISOString() ?? null,
    }));

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Achievements error:', error);
    return NextResponse.json({ success: false, error: 'Failed to load achievements' }, { status: 500 });
  }
}
