# Recommendation Engine

Personalized recommendations (`src/services/recommendation.service.ts`) analyze:

- Subject and topic completion percentages
- Student self-reported understanding ratings (1–5)
- Recent quiz attempt scores
- Incomplete learning sessions

Recommendations are persisted in the `Recommendation` table and surfaced on `/dashboard`.
