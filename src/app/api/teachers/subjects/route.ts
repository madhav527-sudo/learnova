import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { subjectCreateSchema } from '@/lib/validators';

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user || (session.user as any).role !== 'TEACHER') {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
    }
    const teacher = await prisma.teacherProfile.findUnique({ where: { userId: (session.user as any).id } });
    if (!teacher) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });

    const subjects = await prisma.subject.findMany({
      where: { teacherId: teacher.id },
      include: { _count: { select: { enrollments: true, topics: true } } },
    });

    return NextResponse.json({ success: true, data: subjects.map(s => ({
      id: s.id, name: s.name, code: s.code, description: s.description,
      semester: s.semester, color: s.color, enrollments: s._count.enrollments, topics: s._count.topics,
    })) });
  } catch (error) {
    console.error('Teacher subjects error:', error);
    return NextResponse.json({ success: false, error: 'Failed' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user || (session.user as any).role !== 'TEACHER') {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
    }
    const teacher = await prisma.teacherProfile.findUnique({ where: { userId: (session.user as any).id } });
    if (!teacher) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });

    const body = await request.json();
    const parsed = subjectCreateSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ success: false, error: parsed.error.errors[0]?.message }, { status: 400 });

    const subject = await prisma.subject.create({
      data: { ...parsed.data, teacherId: teacher.id },
    });

    return NextResponse.json({ success: true, data: subject }, { status: 201 });
  } catch (error) {
    console.error('Create subject error:', error);
    return NextResponse.json({ success: false, error: 'Failed to create subject' }, { status: 500 });
  }
}
