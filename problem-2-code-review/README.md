# Problem 2: Code Review

If you haven't read [../SCENARIO.md](../SCENARIO.md) yet, do that first.

## Context

This problem uses a different (larger) part of our stack: the actual NestJS + TypeScript backend. The architecture here is:

```
Dashboard (React + React Query) → spendflo-api (NestJS) → spendflo-services (Kotlin/Quarkus)
                                        ↓
                                     MongoDB
```

The dashboard talks to spendflo-api for most things. For complex business logic, spendflo-api forwards to spendflo-services.

## The task

A teammate opened a PR that adds `POST /contracts/:contractId/renew`. It lets users renew an expiring contract with new dates, cost, and optional notes.

Review it like you'd review a real PR from a colleague. For each issue you find: what's wrong, why it matters, how you'd fix it.

No minimum or maximum number of comments. Just focus on what matters.

## The PR

Review the open pull request on this repo: **look at the "Pull requests" tab above** (or [go to it directly](../../pulls)).

Read the PR description first, then look at the diff.

## Existing codebase (for context)

These files are already in production. Use them to understand how things work today:

- `existing/contracts.controller.ts` — current controller with all existing endpoints
- `existing/contracts.constants.ts` — status values, event types
- `existing/contract.schema.ts` — MongoDB schema
- `existing/bulk-update-contracts.dto.ts` — example DTO for reference
- `existing/contract.mutation.ts` — how the React frontend calls contract endpoints

Write your review in [../submissions/PROBLEM2.md](../submissions/PROBLEM2.md).
