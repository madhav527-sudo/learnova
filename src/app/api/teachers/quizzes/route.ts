import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { quizCreateSchema } from '@/lib/validators';

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user || (session.user as any).role !== 'TEACHER') {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const parsed = quizCreateSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ success: false, error: parsed.error.errors[0]?.message }, { status: 400 });

    const { questions, ...quizData } = parsed.data;
    const quiz = await prisma.quiz.create({
      data: {
        ...quizData,
        createdBy: (session.user as any).id,
        questions: {
          create: questions.map((q, i) => ({
            text: q.text,
            options: JSON.stringify(q.options),
            correctAnswer: q.correctAnswer,
            explanation: q.explanation,
            points: q.points,
            order: i,
          })),
        },
      },
      include: { _count: { select: { questions: true } } },
    });

    return NextResponse.json({ success: true, data: quiz }, { status: 201 });
  } catch (error) {
    console.error('Create quiz error:', error);
    return NextResponse.json({ success: false, error: 'Failed to create quiz' }, { status: 500 });
  }
}
