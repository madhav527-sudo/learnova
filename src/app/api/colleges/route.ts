import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const colleges = await prisma.college.findMany({
      select: { id: true, name: true, location: true },
      orderBy: { name: 'asc' },
    });
    return NextResponse.json({ success: true, data: colleges });
  } catch (error) {
    console.error('Colleges error:', error);
    return NextResponse.json({ success: false, error: 'Failed to load colleges' }, { status: 500 });
  }
}
