# LearnMate AI Assistant

LearnMate AI (`src/services/ai.service.ts`) powers context-aware tutoring at `/ai`.

## Modes

1. **OpenAI Mode**: Enabled when `OPENAI_API_KEY` is configured in `.env`. Calls `gpt-4o-mini` with student level, XP, active subject, and topic context.
2. **Built-in Fallback Mode**: Automatically engages if no API key is configured, providing structured explanations, examples, quiz prompts, and weekly study plans.

## Persistence

All conversations and messages are stored in Prisma models `AIConversation` and `AIMessage`.
