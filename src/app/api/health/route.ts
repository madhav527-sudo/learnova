import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({
      success: true,
      data: { status: 'ok', database: 'connected', timestamp: new Date().toISOString() },
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Database connection failed' },
      { status: 503 }
    );
  }
}
