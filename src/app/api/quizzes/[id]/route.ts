import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const { id } = await params;
    const quiz = await prisma.quiz.findUnique({
      where: { id },
      include: { questions: { orderBy: { order: 'asc' } } },
    });

    if (!quiz) return NextResponse.json({ success: false, error: 'Quiz not found' }, { status: 404 });

    return NextResponse.json({
      success: true,
      data: {
        id: quiz.id,
        title: quiz.title,
        description: quiz.description,
        timeLimit: quiz.timeLimit,
        passingScore: quiz.passingScore,
        questions: quiz.questions.map(q => ({
          id: q.id,
          text: q.text,
          options: JSON.parse(q.options),
          points: q.points,
          order: q.order,
        })),
      },
    });
  } catch (error) {
    console.error('Quiz error:', error);
    return NextResponse.json({ success: false, error: 'Failed to load quiz' }, { status: 500 });
  }
}
