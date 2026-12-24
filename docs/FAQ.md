# Frequently Asked Questions

**Does Learnova require an OpenAI API key to run?**  
No. If `OPENAI_API_KEY` is empty, LearnMate AI automatically runs in contextual fallback mode.

**Can I switch from SQLite to PostgreSQL?**  
Yes. Update `provider = "postgresql"` in `prisma/schema.prisma`, set `DATABASE_URL`, and run `npx prisma db push`.

**Where are demo logins listed?**  
See [DEMO_CREDENTIALS.md](DEMO_CREDENTIALS.md).
