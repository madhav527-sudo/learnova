# Changelog

All notable changes to Learnova are documented in this file.

## [1.0.0] - 2026-12-24

### Added
- Complete Next.js 15 App Router frontend with royal blue/purple theme
- Prisma relational database schema covering users, profiles, subjects, topics, concepts, sessions, attendance, feedback, quizzes, achievements, recommendations, and AI chat
- NextAuth v5 credentials authentication with bcrypt hashing and JWT sessions
- Role-based dashboards for Students, Teachers, and Admins
- Admin API suite (`/api/admin/dashboard`, `/api/admin/users`, `/api/admin/subjects`, `/api/admin/analytics`)
- Health check (`/api/health`), Colleges (`/api/colleges`), and Profile (`/api/users/me`) APIs
- LearnMate AI assistant with contextual tutoring and fallback mode
- GitHub Actions CI workflow and Node test suite
- Comprehensive documentation under `docs/`

### Fixed
- Aligned component props across dashboards, subjects, sessions, progress, and achievements
- Fixed Sidebar navigation links (`/ai`, `/teacher`, `/admin`) and added sign-out control
- Wired onboarding, profile, teacher, and admin pages to live database APIs
- Added `SessionProvider` wrapper and App Router `loading`, `error`, and `not-found` boundaries
