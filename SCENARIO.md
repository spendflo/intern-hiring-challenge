# Spendflo — Business Context

Read this before working on either problem.

## What we do

Spendflo is a SaaS procurement platform. We help companies manage their software contracts, track how much they're spending on vendors, and handle renewals. If a company uses 200 different SaaS tools, we're the system that tracks all those contracts, costs, and renewal dates in one place.

## Who uses it

We have 200+ enterprise customers — companies like Notion, Figma, and other fast-growing startups. A typical customer:

- Has hundreds of active software contracts across engineering, sales, marketing, HR, etc.
- Spends $5M–$50M/year on SaaS
- Operates in multiple countries, so contracts are in different currencies (USD, EUR, GBP, INR, etc.)
- Needs to pass SOC 2 and ISO 27001 audits, which means every contract change has to be logged — who changed what and when
- Has different user roles: finance admins who can modify contracts, department heads who manage their own, viewers who can only look
- Absolutely cannot have their data leak to another customer — multi-tenancy isolation is non-negotiable

## What the platform does

The core of the product is contract lifecycle management. A contract goes through stages: it gets created, it's active, it comes up for renewal, it either gets renewed or cancelled. Along the way:

- Spend analytics roll up costs by vendor, department, and time period — often across currencies
- Renewal alerts fire automatically as end dates approach
- Procurement workflows handle the approve → purchase → contract flow
- An audit trail logs every action with who did it and when

## The architecture (simplified)

```
Dashboard (React) → Backend API (Node.js/Express) → MongoDB
```

The API handles auth (JWT + roles), multi-tenant isolation (queries scoped by organizationId), event logging for audit, and business rule validation.
