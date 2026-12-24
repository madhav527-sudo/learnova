import prisma from '@/lib/prisma';

interface AchievementCheck {
  name: string;
  check: (studentId: string) => Promise<boolean>;
}

const achievementChecks: AchievementCheck[] = [
  {
    name: 'First Session',
    check: async (studentId) => {
      const count = await prisma.sessionAttendance.count({ where: { studentId } });
      return count >= 1;
    },
  },
  {
    name: '5 Sessions Completed',
    check: async (studentId) => {
      const count = await prisma.sessionAttendance.count({ where: { studentId } });
      return count >= 5;
    },
  },
  {
    name: '10 Concepts Mastered',
    check: async (studentId) => {
      const count = await prisma.studentProgress.count({
        where: { studentId, conceptId: { not: null }, progressPercent: { gte: 80 } },
      });
      return count >= 10;
    },
  },
  {
    name: '7 Day Streak',
    check: async (studentId) => {
      const streak = await prisma.learningStreak.findUnique({ where: { studentId } });
      return (streak?.currentStreak ?? 0) >= 7;
    },
  },
  {
    name: '30 Day Streak',
    check: async (studentId) => {
      const streak = await prisma.learningStreak.findUnique({ where: { studentId } });
      return (streak?.longestStreak ?? 0) >= 30;
    },
  },
  {
    name: 'Quiz Master',
    check: async (studentId) => {
      const attempts = await prisma.quizAttempt.count({
        where: { studentId, score: { gte: 80 } },
      });
      return attempts >= 5;
    },
  },
  {
    name: 'Perfect Score',
    check: async (studentId) => {
      const perfect = await prisma.quizAttempt.findFirst({
        where: { studentId },
      });
      if (!perfect) return false;
      return perfect.score >= 100;
    },
  },
  {
    name: 'Consistent Learner',
    check: async (studentId) => {
      const count = await prisma.sessionAttendance.count({ where: { studentId } });
      return count >= 20;
    },
  },
  {
    name: '90% Understanding',
    check: async (studentId) => {
      const feedbacks = await prisma.learningFeedback.findMany({
        where: { studentId },
        select: { understandingLevel: true },
      });
      if (feedbacks.length < 5) return false;
      const avg = feedbacks.reduce((s, f) => s + f.understandingLevel, 0) / feedbacks.length;
      return avg >= 4.5;
    },
  },
  {
    name: 'Subject Champion',
    check: async (studentId) => {
      const progress = await prisma.studentProgress.findFirst({
        where: { studentId, conceptId: null, topicId: null, progressPercent: { gte: 90 } },
      });
      return !!progress;
    },
  },
  {
    name: 'Knowledge Seeker',
    check: async (studentId) => {
      const enrollments = await prisma.enrollment.count({ where: { studentId } });
      return enrollments >= 5;
    },
  },
  {
    name: 'AI Explorer',
    check: async (studentId) => {
      const convos = await prisma.aIConversation.count({ where: { studentId } });
      return convos >= 3;
    },
  },
];

export async function checkAndUnlockAchievements(studentId: string) {
  const newlyUnlocked: string[] = [];

  for (const ac of achievementChecks) {
    const achievement = await prisma.achievement.findUnique({ where: { name: ac.name } });
    if (!achievement) continue;

    const alreadyUnlocked = await prisma.studentAchievement.findUnique({
      where: { studentId_achievementId: { studentId, achievementId: achievement.id } },
    });
    if (alreadyUnlocked) continue;

    const qualifies = await ac.check(studentId);
    if (qualifies) {
      await prisma.studentAchievement.create({
        data: { studentId, achievementId: achievement.id },
      });

      // Award XP for achievement
      await prisma.studentProfile.update({
        where: { id: studentId },
        data: { xp: { increment: achievement.xpReward } },
      });

      newlyUnlocked.push(achievement.name);
    }
  }

  return newlyUnlocked;
}
