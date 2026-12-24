# Authentication Architecture

Learnova uses NextAuth v5 (`src/lib/auth.ts`) with the Credentials provider and JWT session strategy:

- Passwords are stored as bcrypt hashes (`passwordHash`).
- `jwt` and `session` callbacks propagate `id`, `role`, and `onboardingComplete`.
- `src/middleware.ts` enforces authentication across protected app and API routes.
- API handlers verify `session.user.role` server-side for `TEACHER` and `ADMIN` endpoints.
