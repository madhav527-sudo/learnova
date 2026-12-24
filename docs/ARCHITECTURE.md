# Learnova Architecture Overview

## Layered Structure

- `src/app/` — Next.js App Router pages (UI) and API Route Handlers (`src/app/api/`)
- `src/components/` — Reusable UI primitives (`ui/`), layouts (`layout/`), dashboard widgets (`dashboard/`), learning tools (`learning/`), and LearnMate chat (`ai/`)
- `src/services/` — Domain business logic (`ai.service.ts`, `progress.service.ts`, `recommendation.service.ts`, `achievement.service.ts`)
- `src/lib/` — Shared infrastructure (`prisma.ts`, `auth.ts`, `validators.ts`, `utils.ts`)
- `src/types/` — Shared TypeScript interfaces
- `prisma/` — Relational schema (`schema.prisma`) and seed data (`seed.ts`)

## Authentication & Authorization Flow

1. `src/middleware.ts` checks for NextAuth session cookies on protected page and API routes.
2. `src/lib/auth.ts` validates credentials against bcrypt password hashes stored in Prisma `User`.
3. Every protected API route calls `await auth()` and verifies `session.user.role` server-side.
