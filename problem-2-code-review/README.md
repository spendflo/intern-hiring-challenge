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

## Files

Start with `PR-DESCRIPTION.md` — that's the PR description.

**Existing codebase (in `existing/`)** — these are already in production, use them for context:
- `contracts.controller.ts` — current controller with all existing endpoints
- `contracts.constants.ts` — status values, event types
- `contract.schema.ts` — MongoDB schema
- `bulk-update-contracts.dto.ts` — example DTO for reference
- `contract.mutation.ts` — how the React frontend calls contract endpoints

**The PR (in `pr/`)** — this is what you're reviewing:
- `renew-contract.dto.ts` — request validation
- `contracts.controller.ts` — new endpoint
- `contracts.service.ts` — business logic
- `contracts.data-access.repository.ts` — database query
- `contracts.controller.spec.ts` — test

Write your review in [../submissions/PROBLEM2.md](../submissions/PROBLEM2.md).
