# Deployment Guide

## Environment Setup

Configure the following environment variables on your hosting platform (Vercel, Railway, Render, or Docker):

- `DATABASE_URL` — Production PostgreSQL connection string (or SQLite for single-node demos)
- `AUTH_SECRET` — Cryptographically strong random secret (`openssl rand -base64 32`)
- `NEXTAUTH_URL` — Canonical HTTPS origin URL
- `OPENAI_API_KEY` — Optional key enabling live OpenAI responses for LearnMate AI
- `NEXT_PUBLIC_APP_URL` — Public site URL

## Build & Migrate

```bash
npm ci
npx prisma generate
npx prisma db push
npm run build
npm run start
```
