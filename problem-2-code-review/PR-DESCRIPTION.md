# PR #4872: Add contract renewal endpoint

**Author:** dev-intern-test
**Branch:** `feature/contract-renewal-endpoint`
**Base:** `main`

## Summary

Adds a new `POST /contracts/:contractId/renew` endpoint that allows users to renew an existing contract. When a contract is approaching its end date, users can trigger a renewal which:

1. Validates the renewal request (new end date, updated cost, optional notes)
2. Updates the contract's status and dates
3. Creates an audit log entry
4. Returns the updated contract

This is called from the **Contracts Detail** page in the dashboard when a user clicks "Renew Contract" on contracts with status `UPCOMING_RENEWAL` or `ACTIVE`.

## Changes

- `server/src/contracts/contracts.controller.ts` — New `POST /:contractId/renew` endpoint
- `server/src/contracts/contracts.service.ts` — `renewContract()` business logic
- `server/src/dto/contracts/renew-contract.dto.ts` — Request validation DTO
- `server/src/data-access/repositories/contracts.data-access.repository.ts` — New `renewContract()` query
- `server/src/contracts/contracts.controller.spec.ts` — Unit test for the new endpoint

## Test plan

- Tested locally with Postman against a dev database
- Verified the dashboard renewal button triggers the correct API call
- Checked that expired contracts cannot be renewed

## Related

- Jira: SPEND-3421
- Figma: [Contract Renewal Flow](https://figma.com/...)
- Dashboard PR: #1203 (adds the "Renew" button to contract details page)
