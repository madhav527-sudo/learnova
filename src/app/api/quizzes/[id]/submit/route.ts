import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { quizSubmitSchema } from '@/lib/validators';
import { onQuizComplete } from '@/services/progress.service';
import { checkAndUnlockAchievements } from '@/services/achievement.service';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const { id: quizId } = await params;
    const body = await request.json();
    const parsed = quizSubmitSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ success: false, error: 'Invalid submission' }, { status: 400 });

    const userId = (session.user as any).id;
    const profile = await prisma.studentProfile.findUnique({ where: { userId } });
    if (!profile) return NextResponse.json({ success: false, error: 'Profile not found' }, { status: 404 });

    const quiz = await prisma.quiz.findUnique({
      where: { id: quizId },
      include: { questions: true },
    });
    if (!quiz) return NextResponse.json({ success: false, error: 'Quiz not found' }, { status: 404 });

    // Grade the quiz
    let score = 0;
    let totalPoints = 0;
    const results = quiz.questions.map(q => {
      totalPoints += q.points;
      const selected = parsed.data.answers[q.id];
      const correct = selected === q.correctAnswer;
      if (correct) score += q.points;
      return {
        questionId: q.id,
        correct,
        correctAnswer: q.correctAnswer,
        selectedAnswer: selected ?? -1,
        explanation: q.explanation,
      };
    });

    const percentage = totalPoints > 0 ? Math.round((score / totalPoints) * 100) : 0;

    // Save attempt
    await prisma.quizAttempt.create({
      data: {
        quizId,
        studentId: profile.id,
        score: percentage,
        totalPoints,
        answers: JSON.stringify(parsed.data.answers),
        completedAt: new Date(),
      },
    });

    // Award XP
    const xpResult = await onQuizComplete(profile.id, quizId, percentage, 100);

    // Check achievements
    const newAchievements = await checkAndUnlockAchievements(profile.id);

    return NextResponse.json({
      success: true,
      data: {
        score,
        totalPoints,
        percentage,
        passed: percentage >= quiz.passingScore,
        xpEarned: xpResult.xpEarned,
        newAchievements,
        answers: results,
      },
    });
  } catch (error) {
    console.error('Quiz submit error:', error);
    return NextResponse.json({ success: false, error: 'Failed to submit quiz' }, { status: 500 });
  }
}
