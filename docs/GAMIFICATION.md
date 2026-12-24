# Gamification System

Learnova rewards active learning with persistent database state:

- **XP**: Earned from attending sessions, completing concepts, submitting feedback, and passing quizzes.
- **Levels**: `floor(xp / 500) + 1`. Each level requires 500 XP.
- **Streaks**: Daily learning activity updates `LearningStreak.currentStreak` and `longestStreak`.
- **Achievements**: 12 seeded badges covering sessions, mastery, streaks, quizzes, and AI exploration.
