# Security Policy

## Implemented Controls

- **Password Storage**: Hashed with `bcryptjs`; hashes are never returned by API handlers.
- **Session Management**: NextAuth v5 JWT strategy signed with `AUTH_SECRET`.
- **Role Enforcement**: `TEACHER` and `ADMIN` routes validate `session.user.role` strictly on the server.
- **Input Validation**: Incoming request payloads are validated with `zod` schemas.
- **SQL Injection Prevention**: All database access uses parameterized Prisma ORM queries.
- **Secret Hygiene**: `.env`, `.env.local`, and local database files are excluded via `.gitignore`.
