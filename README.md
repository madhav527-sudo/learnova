# Learnova — Learn Smarter. Understand Better. Grow Faster.

A full-stack AI-powered college learning platform built with **Next.js 15 (App Router)**, **TypeScript**, **Prisma ORM**, **SQLite** (PostgreSQL-ready), **NextAuth v5**, and **LearnMate AI**.

## Features

- **Student Ecosystem**: Onboarding, subject browsing & enrollment, live/recorded learning sessions, attendance tracking, concept mastery, understanding feedback, quizzes, progress dashboards, analytics charts, XP/levels/streaks/achievements, personalized recommendations, resources library, and **LearnMate AI** chat assistant.
- **Teacher Portal**: Class overview dashboard, subject management, session scheduling, student roster & feedback monitoring, and quiz creation APIs.
- **Admin Portal**: Platform metrics dashboard, user directory, subject management, and engagement analytics APIs.
- **Security**: bcrypt password hashing, NextAuth JWT sessions, route-protection middleware, role-based API authorization (`STUDENT` / `TEACHER` / `ADMIN`), and Zod input validation.

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, CSS Modules, Lucide Icons, Recharts
- **Backend**: Next.js Route Handlers (REST APIs), Service layer (`src/services/`)
- **Database**: Prisma ORM + SQLite (`prisma/schema.prisma`)
- **Authentication**: NextAuth v5 (Credentials provider + JWT strategy)
- **AI**: LearnMate AI (`src/services/ai.service.ts`) with OpenAI support and contextual fallback mode

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Required variables:

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | Database connection URL (`file:./dev.db` for local SQLite) |
| `AUTH_SECRET` | Secret key used by NextAuth v5 |
| `NEXTAUTH_URL` | Base URL (`http://localhost:3000`) |
| `OPENAI_API_KEY` | Optional OpenAI API key (uses built-in LearnMate fallback if unset) |
| `NEXT_PUBLIC_APP_URL` | Public app URL (`http://localhost:3000`) |

### 3. Setup & Seed Database

```bash
npm run db:push
npm run db:seed
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Production Build

```bash
npm run build
npm run start
```

## Demo Credentials

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@learnova.com` | `admin123` |
| Teacher | `prof.sharma@learnova.com` | `teacher123` |
| Teacher | `prof.kumar@learnova.com` | `teacher123` |
| Student | `rahul@learnova.com` | `student123` |
| Student | `priya@learnova.com` | `student123` |
| Student | `arjun@learnova.com` | `student123` |

## Documentation

- [API Reference](docs/API.md)
- [Architecture Overview](docs/ARCHITECTURE.md)
- [Deployment Guide](docs/DEPLOYMENT.md)
- [Security Policy](docs/SECURITY.md)
- [User Flows](docs/USER_FLOWS.md)
- [Contributing](docs/CONTRIBUTING.md)
