# Testing Guide

## Unit Tests

Learnova uses Node's built-in test runner:

```bash
npm test
```

## Type Check & Build

```bash
npx tsc --noEmit
npm run build
```

## Smoke Checks

After starting the server with `npm run start`:

1. Visit `/` and verify the landing page renders cleanly.
2. Visit `/login` and sign in with `rahul@learnova.com` / `student123`.
3. Verify `/dashboard`, `/subjects`, `/sessions`, `/progress`, `/analytics`, `/achievements`, `/resources`, `/ai`, and `/profile`.
4. Verify `/api/health` returns `{ success: true, data: { status: "ok" } }`.
