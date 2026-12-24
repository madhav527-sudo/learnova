import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const subjectId = searchParams.get('subjectId');
    const type = searchParams.get('type');

    const resources = await prisma.resource.findMany({
      where: {
        ...(subjectId ? { subjectId } : {}),
        ...(type ? { type } : {}),
      },
      include: {
        subject: { select: { name: true } },
        topic: { select: { name: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    return NextResponse.json({
      success: true,
      data: resources.map(r => ({
        id: r.id, title: r.title, type: r.type, url: r.url,
        subjectName: r.subject.name, topicName: r.topic?.name ?? null,
        createdAt: r.createdAt.toISOString(),
      })),
    });
  } catch (error) {
    console.error('Resources error:', error);
    return NextResponse.json({ success: false, error: 'Failed to load resources' }, { status: 500 });
  }
}
