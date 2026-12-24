import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { aiChatSchema } from '@/lib/validators';
import { getAIResponse } from '@/services/ai.service';

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const parsed = aiChatSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ success: false, error: parsed.error.errors[0]?.message }, { status: 400 });

    const userId = (session.user as any).id;
    const profile = await prisma.studentProfile.findUnique({ where: { userId } });
    if (!profile) return NextResponse.json({ success: false, error: 'Profile not found' }, { status: 404 });

    let conversationId = parsed.data.conversationId;

    // Create or get conversation
    if (!conversationId) {
      const convo = await prisma.aIConversation.create({
        data: {
          studentId: profile.id,
          title: parsed.data.message.slice(0, 50),
          subjectId: parsed.data.subjectId,
          topicId: parsed.data.topicId,
        },
      });
      conversationId = convo.id;
    }

    // Save user message
    await prisma.aIMessage.create({
      data: { conversationId, role: 'user', content: parsed.data.message },
    });

    // Get AI response
    const response = await getAIResponse(
      parsed.data.message, profile.id, parsed.data.subjectId, parsed.data.topicId
    );

    // Save assistant message
    const aiMsg = await prisma.aIMessage.create({
      data: { conversationId, role: 'assistant', content: response },
    });

    // Update conversation title if first message
    const msgCount = await prisma.aIMessage.count({ where: { conversationId } });
    if (msgCount <= 2) {
      await prisma.aIConversation.update({
        where: { id: conversationId },
        data: { title: parsed.data.message.slice(0, 60) },
      });
    }

    return NextResponse.json({
      success: true,
      data: {
        conversationId,
        message: { id: aiMsg.id, role: 'assistant', content: response, createdAt: aiMsg.createdAt.toISOString() },
      },
    });
  } catch (error) {
    console.error('AI chat error:', error);
    return NextResponse.json({ success: false, error: 'Failed to get AI response' }, { status: 500 });
  }
}
