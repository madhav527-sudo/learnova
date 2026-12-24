import prisma from '@/lib/prisma';

export async function generateRecommendations(studentId: string) {
  // Clear old incomplete recommendations
  await prisma.recommendation.deleteMany({
    where: { studentId, isCompleted: false },
  });

  const recommendations: {
    type: string;
    title: string;
    description: string;
    reason: string;
    priority: number;
    relatedSubjectId?: string;
  }[] = [];

  // Get enrolled subjects with progress
  const enrollments = await prisma.enrollment.findMany({
    where: { studentId, status: 'ACTIVE' },
    include: {
      subject: {
        include: {
          topics: { include: { concepts: true } },
          quizzes: true,
        },
      },
    },
  });

  for (const enrollment of enrollments) {
    const subjectProgress = await prisma.studentProgress.findMany({
      where: { studentId, subjectId: enrollment.subjectId, conceptId: { not: null } },
    });

    const totalConcepts = enrollment.subject.topics.reduce((s, t) => s + t.concepts.length, 0);
    const completedConcepts = subjectProgress.filter(p => p.progressPercent >= 80).length;
    const overallPercent = totalConcepts > 0 ? (completedConcepts / totalConcepts) * 100 : 0;

    // Find weak topics
    for (const topic of enrollment.subject.topics) {
      const topicProgress = subjectProgress.filter(p => p.topicId === topic.id);
      const topicPercent = topic.concepts.length > 0
        ? (topicProgress.filter(p => p.progressPercent >= 80).length / topic.concepts.length) * 100
        : 0;

      if (topicPercent < 50 && topicPercent > 0) {
        recommendations.push({
          type: 'REVISE',
          title: `Revise ${topic.name}`,
          description: `Your understanding of ${topic.name} is at ${Math.round(topicPercent)}%. Review the key concepts to strengthen your foundation.`,
          reason: `Low progress in ${enrollment.subject.name}`,
          priority: 90 - Math.round(topicPercent),
          relatedSubjectId: enrollment.subjectId,
        });
      }
    }

    // Check quiz performance
    const quizAttempts = await prisma.quizAttempt.findMany({
      where: { studentId, quiz: { subjectId: enrollment.subjectId } },
      orderBy: { completedAt: 'desc' },
      take: 3,
    });

    const avgQuizScore = quizAttempts.length > 0
      ? quizAttempts.reduce((s, a) => s + a.score, 0) / quizAttempts.length
      : -1;

    if (avgQuizScore >= 0 && avgQuizScore < 60) {
      recommendations.push({
        type: 'PRACTICE',
        title: `Practice ${enrollment.subject.name} Quizzes`,
        description: `Your average quiz score is ${Math.round(avgQuizScore)}%. Take more practice quizzes to improve.`,
        reason: 'Low quiz performance',
        priority: 85,
        relatedSubjectId: enrollment.subjectId,
      });
    }

    // Suggest upcoming sessions
    if (overallPercent < 30) {
      recommendations.push({
        type: 'WATCH',
        title: `Attend ${enrollment.subject.name} Sessions`,
        description: `You've completed ${Math.round(overallPercent)}% of this subject. Attending sessions will help you catch up.`,
        reason: 'Low overall progress',
        priority: 80,
        relatedSubjectId: enrollment.subjectId,
      });
    }

    // Suggest quizzes for subjects with good progress but no quiz attempts
    if (overallPercent > 50 && quizAttempts.length === 0 && enrollment.subject.quizzes.length > 0) {
      recommendations.push({
        type: 'QUIZ',
        title: `Take a ${enrollment.subject.name} Quiz`,
        description: `You've made good progress! Test your knowledge with a quiz.`,
        reason: 'Good progress, no quizzes taken',
        priority: 60,
        relatedSubjectId: enrollment.subjectId,
      });
    }

    // Suggest exploring new topics
    const unexploredTopics = enrollment.subject.topics.filter(t => {
      const progress = subjectProgress.filter(p => p.topicId === t.id);
      return progress.length === 0;
    });

    if (unexploredTopics.length > 0 && unexploredTopics.length < enrollment.subject.topics.length) {
      const topic = unexploredTopics[0];
      recommendations.push({
        type: 'EXPLORE',
        title: `Start ${topic.name}`,
        description: `You haven't explored this topic yet. Begin learning to expand your knowledge.`,
        reason: `New topic in ${enrollment.subject.name}`,
        priority: 50,
        relatedSubjectId: enrollment.subjectId,
      });
    }
  }

  // Sort by priority and take top 8
  recommendations.sort((a, b) => b.priority - a.priority);
  const top = recommendations.slice(0, 8);

  // Save to database
  for (const rec of top) {
    await prisma.recommendation.create({
      data: { studentId, ...rec },
    });
  }

  return top;
}
