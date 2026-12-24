import prisma from '@/lib/prisma';

const SIMULATED_RESPONSES: Record<string, string[]> = {
  explain: [
    "Let me break this down for you.\n\n**Key Concepts:**\n\n1. **Foundation**: This topic builds on fundamental principles that connect related ideas together.\n\n2. **Core Mechanism**: At its heart, this concept works by establishing relationships between data points and organizing them in a structured way.\n\n3. **Practical Application**: In real-world scenarios, you'd use this when you need to efficiently manage, query, or transform information.\n\n**Think of it this way**: Imagine you're organizing a library. Each book has properties (title, author, genre). This concept helps you create rules for how those properties relate to each other.\n\nWould you like me to go deeper into any specific aspect?",
  ],
  example: [
    "Here's a practical example:\n\n```\n// Consider a Student Management System\n\n// Step 1: Define the structure\nStudent {\n  id: unique identifier\n  name: text\n  courses: list of Course references\n}\n\n// Step 2: Apply the concept\n// Each student can enroll in multiple courses\n// Each course can have multiple students\n// This creates a many-to-many relationship\n\n// Step 3: Query the data\nfindStudentCourses(studentId) → returns all enrolled courses\nfindCourseStudents(courseId) → returns all enrolled students\n```\n\nThis example shows how the concept works in practice. The key takeaway is that proper structure makes data management much easier.\n\nWant me to create a more specific example for your current topic?",
  ],
  quiz: [
    "Let's test your knowledge! 🧠\n\n**Question 1**: What is the primary purpose of normalization in databases?\n- A) To make queries faster\n- B) To reduce data redundancy\n- C) To add more tables\n- D) To increase storage\n\n**Question 2**: Which normal form deals with removing partial dependencies?\n- A) 1NF\n- B) 2NF\n- C) 3NF\n- D) BCNF\n\n**Question 3**: True or False: A relation in 3NF is always in 2NF.\n\nTake your time and share your answers when ready! I'll explain each one. 📝",
  ],
  study_plan: [
    "Here's a personalized study plan based on your progress:\n\n📅 **This Week's Plan**\n\n**Monday - Review Foundations** (45 min)\n- Revisit core definitions\n- Review your notes from completed sessions\n- Focus on concepts with < 60% understanding\n\n**Wednesday - Practice** (60 min)\n- Work through 2 practice quizzes\n- Solve 5 conceptual problems\n- Note any areas of confusion\n\n**Friday - Deep Dive** (45 min)\n- Explore advanced applications\n- Connect concepts across topics\n- Try teaching the concept to yourself out loud\n\n**Weekend - Consolidation** (30 min)\n- Quick revision of the week's material\n- Take a comprehensive quiz\n- Update your understanding ratings\n\n💡 **Tips**: \n- Start each session by reviewing what you learned last time\n- Use active recall instead of passive re-reading\n- Take breaks every 25 minutes (Pomodoro technique)\n\nShall I adjust this plan for any specific areas?",
  ],
  default: [
    "That's a great question! Let me help you with that.\n\nBased on your current learning progress, here are my thoughts:\n\n1. **Understanding the Basics**: Make sure you have a solid grasp of the foundational concepts before moving to advanced topics.\n\n2. **Practice Regularly**: Consistent practice is more effective than cramming. Try to study a little bit each day.\n\n3. **Active Learning**: Instead of just reading, try to explain concepts in your own words or teach them to someone else.\n\n4. **Use Multiple Resources**: Different explanations can help you see the same concept from various angles.\n\nWould you like me to focus on any specific topic or explain something in more detail? I'm here to help! 🎓",
  ],
};

function getResponseCategory(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('explain') || lower.includes('what is') || lower.includes('define') || lower.includes('how does')) return 'explain';
  if (lower.includes('example') || lower.includes('show me') || lower.includes('demonstrate')) return 'example';
  if (lower.includes('quiz') || lower.includes('test')) return 'quiz';
  if (lower.includes('study plan') || lower.includes('what should i study') || lower.includes('plan')) return 'study_plan';
  return 'default';
}

export async function getAIResponse(
  message: string,
  studentId: string,
  subjectId?: string,
  topicId?: string,
) {
  // Build context
  const student = await prisma.studentProfile.findUnique({
    where: { id: studentId },
    include: { user: { select: { name: true } } },
  });

  let context = `Student: ${student?.user.name || 'Student'}, Level ${student?.level || 1}, ${student?.xp || 0} XP.`;

  if (subjectId) {
    const subject = await prisma.subject.findUnique({ where: { id: subjectId }, select: { name: true } });
    if (subject) context += ` Currently studying: ${subject.name}.`;
  }

  if (topicId) {
    const topic = await prisma.topic.findUnique({ where: { id: topicId }, select: { name: true } });
    if (topic) context += ` Current topic: ${topic.name}.`;
  }

  // Try OpenAI if API key is set
  if (process.env.OPENAI_API_KEY) {
    try {
      const { default: OpenAI } = await import('openai');
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

      const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: `You are LearnMate AI, a friendly and knowledgeable learning assistant for college students on the Learnova platform. ${context} Help them understand concepts, provide examples, create study plans, and quiz them. Be encouraging, use emojis sparingly, and format responses with markdown. Keep answers focused and educational.`,
          },
          { role: 'user', content: message },
        ],
        max_tokens: 1000,
        temperature: 0.7,
      });

      return completion.choices[0]?.message?.content || 'I apologize, I could not generate a response. Please try again.';
    } catch {
      // Fall through to simulated response
    }
  }

  // Simulated response
  const category = getResponseCategory(message);
  const responses = SIMULATED_RESPONSES[category] || SIMULATED_RESPONSES.default;
  return responses[Math.floor(Math.random() * responses.length)];
}
