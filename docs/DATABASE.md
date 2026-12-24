# Database Schema Overview

Learnova uses Prisma ORM defined in `prisma/schema.prisma`.

## Core Entities

- **Identity**: `User`, `StudentProfile`, `TeacherProfile`, `College`, `Department`
- **Curriculum**: `Subject`, `Topic`, `Concept`, `Enrollment`, `Resource`
- **Delivery**: `LearningSession`, `SessionAttendance`, `SessionProgress`, `LearningFeedback`
- **Assessment**: `Quiz`, `Question`, `QuizAttempt`
- **Engagement**: `StudentProgress`, `LearningStreak`, `Achievement`, `StudentAchievement`, `Recommendation`, `Notification`
- **AI Tutoring**: `AIConversation`, `AIMessage`

## Local Database Commands

```bash
npm run db:generate
npm run db:push
npm run db:seed
npm run db:studio
```
