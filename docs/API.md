# Learnova API Reference

All protected routes require an authenticated NextAuth session cookie. Responses follow the standard envelope:

```json
{
  "success": true,
  "data": {}
}
```

Errors return:

```json
{
  "success": false,
  "error": "Human-readable error message"
}
```

## Authentication

- `POST /api/auth/register` — Create a new user account (`name`, `email`, `password`, `role`)
- `GET|POST /api/auth/[...nextauth]` — NextAuth v5 session, sign-in, and sign-out handlers

## Health & Profile

- `GET /api/health` — Application health check
- `GET /api/colleges` — List colleges for student onboarding
- `GET|PATCH /api/users/me` — Fetch or update the authenticated user's profile

## Student APIs

- `GET /api/students/dashboard` — Aggregated stats, subjects, sessions, recommendations, achievements, and weekly activity
- `POST /api/students/onboarding` — Persist year, semester, college, and enrolled subjects
- `GET /api/subjects` — Browse subjects (`?semester=&search=`)
- `GET /api/subjects/[id]` — Subject details, topics, concepts, sessions, resources, quizzes
- `POST /api/subjects/[id]/enroll` — Enroll authenticated student in a subject
- `GET /api/sessions` — List learning sessions
- `GET /api/sessions/[id]` — Session detail & concept progress
- `POST /api/sessions/[id]/join` — Record attendance and session start
- `POST /api/sessions/[id]/complete` — Complete session, update progress, XP, streak, and achievements
- `POST /api/feedback` — Submit understanding level rating (1–5) and notes
- `GET /api/progress` — Overall and per-subject progress metrics
- `GET /api/analytics` — Study hours, quiz scores, understanding trend, and subject breakdown
- `GET /api/achievements` — All achievements with unlocked status
- `GET /api/recommendations` — Active personalized recommendations
- `GET /api/resources` — Learning resources across subjects
- `GET /api/notifications` — User notifications
- `GET /api/quizzes/[id]` — Fetch quiz and questions
- `POST /api/quizzes/[id]/submit` — Submit quiz answers and score attempt

## LearnMate AI

- `POST /api/ai/chat` — Send message to LearnMate AI with contextual history
- `GET /api/ai/conversations` — List student conversations
- `GET|DELETE /api/ai/conversations/[id]` — Load or remove a conversation

## Teacher APIs (`TEACHER` role)

- `GET /api/teachers/dashboard` — Teacher metrics, recent feedback, upcoming sessions
- `GET|POST /api/teachers/subjects` — List or create teacher subjects
- `GET|POST /api/teachers/sessions` — List or schedule sessions
- `GET /api/teachers/students` — Enrolled students overview
- `POST /api/teachers/quizzes` — Create quizzes and questions

## Admin APIs (`ADMIN` role)

- `GET /api/admin/dashboard` — Platform-wide KPIs
- `GET /api/admin/users` — List platform users
- `GET /api/admin/subjects` — List all subjects with enrollment counts
- `GET /api/admin/analytics` — Engagement and popular subject analytics
