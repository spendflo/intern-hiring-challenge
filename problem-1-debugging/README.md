# Problem 1: Debugging

## Setup

```bash
cd problem-1-debugging
npm install
npm test
```

Tests pass. The app runs. But there are bugs.

## What is this

A simplified version of our contract management API — Express + MongoDB. It handles creating, renewing, and cancelling software contracts.

If you haven't already, read [../SCENARIO.md](../SCENARIO.md) first. The business context matters here.

## The codebase

```
src/
├── index.js                    # Express app setup
├── models/contract.js          # Mongoose schema and enums
├── middleware/auth.js          # JWT auth and role checking
├── services/contractService.js # Business logic
├── routes/contracts.js         # Route handlers
└── utils/money.js              # Currency formatting and calculations
```

~300 lines total. Read all of it.

## What to do

This was written by a junior developer. The tests pass, but the code has bugs — the kind that would cause real problems in production with 200+ enterprise customers.

Find the bugs. Pick your **top 3 most critical**. For each:

1. What's the bug? (file, function, what's wrong)
2. What's the impact in production?
3. How would you fix it?

**Only submit 3.** Deciding what matters most is part of the challenge. Use the business context from SCENARIO.md to guide your thinking.

Write your answers in [../submissions/PROBLEM1.md](../submissions/PROBLEM1.md).
