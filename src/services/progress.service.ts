import prisma from '@/lib/prisma';

// ─── XP CONSTANTS ──────────────────────────────────────────
const XP_SESSION_COMPLETE = 25;
const XP_CONCEPT_COMPLETE = 10;
const XP_QUIZ_COMPLETE = 15;
const XP_QUIZ_PERFECT = 50;
const XP_FEEDBACK_GIVEN = 5;

export async function updateStudentXP(studentId: string, xpAmount: number) {
  const profile = await prisma.studentProfile.update({
    where: { id: studentId },
    data: { xp: { increment: xpAmount } },
  });
  
  // Recalculate level (every 500 XP = 1 level)
  const newLevel = Math.floor(profile.xp / 500) + 1;
  if (newLevel !== profile.level) {
    await prisma.studentProfile.update({
      where: { id: studentId },
      data: { level: newLevel },
    });
  }
  
  return { xp: profile.xp, level: newLevel, xpAwarded: xpAmount };
}

export async function updateStreak(studentId: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let streak = await prisma.learningStreak.findUnique({
    where: { studentId },
  });

  if (!streak) {
    streak = await prisma.learningStreak.create({
      data: {
        studentId,
        currentStreak: 1,
        longestStreak: 1,
        lastActivityDate: new Date(),
      },
    });
    return streak;
  }

  const lastActivity = new Date(streak.lastActivityDate);
  lastActivity.setHours(0, 0, 0, 0);
  const diffDays = Math.floor((today.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24));

  let newStreak = streak.currentStreak;
  if (diffDays === 1) {
    newStreak += 1;
  } else if (diffDays > 1) {
    newStreak = 1;
  }
  // diffDays === 0 means same day, keep current streak

  const longest = Math.max(newStreak, streak.longestStreak);

  return prisma.learningStreak.update({
    where: { studentId },
    data: {
      currentStreak: newStreak,
      longestStreak: longest,
      lastActivityDate: new Date(),
    },
  });
}

export async function calculateSubjectProgress(studentId: string, subjectId: string) {
  const subject = await prisma.subject.findUnique({
    where: { id: subjectId },
    include: {
      topics: {
        include: {
          concepts: true,
        },
      },
    },
  });

  if (!subject) return 0;

  const totalConcepts = subject.topics.reduce((sum, t) => sum + t.concepts.length, 0);
  if (totalConcepts === 0) return 0;

  const completedProgress = await prisma.studentProgress.count({
    where: {
      studentId,
      subjectId,
      conceptId: { not: null },
      progressPercent: { gte: 50 },
    },
  });

  const percent = Math.round((completedProgress / totalConcepts) * 100);

  // Upsert subject-level progress
  await prisma.studentProgress.upsert({
    where: {
      studentId_subjectId_topicId_conceptId: {
        studentId,
        subjectId,
        topicId: null as unknown as string,
        conceptId: null as unknown as string,
      },
    },
    update: { progressPercent: percent, lastActivity: new Date() },
    create: {
      studentId,
      subjectId,
      progressPercent: percent,
      lastActivity: new Date(),
    },
  });

  return percent;
}

export async function onSessionComplete(studentId: string, sessionId: string) {
  // 1. Update attendance
  await prisma.sessionAttendance.upsert({
    where: { sessionId_studentId: { sessionId, studentId } },
    update: { status: 'PRESENT', leftAt: new Date() },
    create: { sessionId, studentId, status: 'PRESENT' },
  });

  // 2. Get session with topic/subject info
  const session = await prisma.learningSession.findUnique({
    where: { id: sessionId },
    include: {
      topic: {
        include: {
          subject: true,
          concepts: true,
        },
      },
    },
  });

  if (!session) return null;

  let xpEarned = XP_SESSION_COMPLETE;

  // 3. Mark concepts as progressed
  for (const concept of session.topic.concepts) {
    await prisma.studentProgress.upsert({
      where: {
        studentId_subjectId_topicId_conceptId: {
          studentId,
          subjectId: session.topic.subjectId,
          topicId: session.topic.id,
          conceptId: concept.id,
        },
      },
      update: { progressPercent: 100, lastActivity: new Date() },
      create: {
        studentId,
        subjectId: session.topic.subjectId,
        topicId: session.topic.id,
        conceptId: concept.id,
        progressPercent: 100,
        lastActivity: new Date(),
      },
    });

    await prisma.sessionProgress.upsert({
      where: { sessionId_studentId_conceptId: { sessionId, studentId, conceptId: concept.id } },
      update: { completed: true, completedAt: new Date() },
      create: { sessionId, studentId, conceptId: concept.id, completed: true, completedAt: new Date() },
    });

    xpEarned += XP_CONCEPT_COMPLETE;
  }

  // 4. Recalculate subject progress
  await calculateSubjectProgress(studentId, session.topic.subjectId);

  // 5. Update XP
  const xpResult = await updateStudentXP(studentId, xpEarned);

  // 6. Update streak
  await updateStreak(studentId);

  // 7. Update study hours
  await prisma.studentProfile.update({
    where: { id: studentId },
    data: { totalStudyHours: { increment: session.duration / 60 } },
  });

  return { xpEarned, ...xpResult };
}

export async function onQuizComplete(studentId: string, quizId: string, score: number, totalPoints: number) {
  const percentage = (score / totalPoints) * 100;
  let xpEarned = XP_QUIZ_COMPLETE;
  
  if (percentage === 100) xpEarned += XP_QUIZ_PERFECT;
  else if (percentage >= 80) xpEarned += 25;
  else if (percentage >= 60) xpEarned += 10;

  await updateStudentXP(studentId, xpEarned);
  await updateStreak(studentId);

  return { xpEarned, percentage };
}

export async function onFeedbackGiven(studentId: string) {
  await updateStudentXP(studentId, XP_FEEDBACK_GIVEN);
}
