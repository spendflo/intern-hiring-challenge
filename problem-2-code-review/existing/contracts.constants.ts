// server/src/contracts/contracts.constants.ts

import { ContractStatus, RenewalStatus } from '../schemas/contract.schema';

export const CONTRACT_EVENTS = Object.freeze({
  CONTRACT_CREATED: 'CONTRACT_CREATED',
  CONTRACT_VERIFIED: 'CONTRACT_VERIFIED',
  CONTRACT_UPDATED: 'CONTRACT_UPDATED',
  CONTRACT_CANCELLED: 'CONTRACT_CANCELLED',
  CONTRACT_UNDO_CANCEL: 'CONTRACT_UNDO_CANCEL',
  CONTRACT_DELETED: 'CONTRACT_DELETED',
  CONTRACT_OWNER_CHANGED: 'CONTRACT_OWNER_CHANGED',
  FOLLOWER_ADDED: 'FOLLOWER_ADDED',
  FOLLOWER_REMOVED: 'FOLLOWER_REMOVED',
  CUSTOMER_TO_BUY: 'CUSTOMER_TO_BUY',
  SPENDFLO_TO_BUY: 'SPENDFLO_TO_BUY',
  POPULATE_USAGE_STATS: 'POPULATE_USAGE_STATS',
  BOT_UPDATED_CONTRACT_OWNER: 'BOT_UPDATED_CONTRACT_OWNER',
  CONTRACT_OWNER_UPDATED_ON_USER_DELETION: 'CONTRACT_OWNER_UPDATED_ON_USER_DELETION',
  CONTRACT_EXPIRED: 'CONTRACT_EXPIRED',
});

export const CONTRACT_EDIT_KIND = Object.freeze({
  FULL_UPDATE: 'FULL_UPDATE',
  MINIMAL_UPDATE: 'MINIMAL_UPDATE',
});

export const CONTRACTS_STATUS_LABELS = Object.freeze({
  ACTIVE: 'Active',
  UPCOMING_RENEWAL: 'Upcoming Renewal',
  RENEWAL_REQUESTED: 'Renewal Requested',
  EXPIRED: 'Expired',
  CANCELLED: 'Canceled',
  INCOMPLETE: 'Incomplete',
  BLANK: 'Blank',
  RENEWAL_COMPLETED: 'Renewal Completed',
  COMMENCING_SOON: 'Commencing Soon',
});

export const BILLING_FREQUENCY_STATUS = Object.freeze({
  MONTHLY: 'Monthly',
  QUARTERLY: 'Quarterly',
  HALF_YEARLY: 'Half yearly',
  ANNUAL: 'Annual',
  UPFRONT: 'Upfront',
});

export const RENEWAL_EVENTS = {
  WILL_NOT_RENEW: 'WILL_NOT_RENEW',
  RENEWED_OFFLINE: 'RENEWED_OFFLINE',
};

export const RenewalToActiveContractStatusMapper = {
  [RenewalStatus.NOT_STARTED]: ContractStatus.ACTIVE,
  [RenewalStatus.NOT_APPLICABLE]: ContractStatus.ACTIVE,
  [RenewalStatus.ALERTED]: ContractStatus.UPCOMING_RENEWAL,
  [RenewalStatus.IN_PROGRESS]: ContractStatus.RENEWAL_REQUESTED,
  [RenewalStatus.COMPLETED]: ContractStatus.RENEWAL_COMPLETED,
};

export const ActiveContractStatusToRenewalStatusMapper = {
  [ContractStatus.ACTIVE]: RenewalStatus.NOT_STARTED,
  [ContractStatus.UPCOMING_RENEWAL]: RenewalStatus.ALERTED,
  [ContractStatus.RENEWAL_REQUESTED]: RenewalStatus.IN_PROGRESS,
  [ContractStatus.RENEWAL_COMPLETED]: RenewalStatus.COMPLETED,
};

export const legacyActiveContractstatus: string[] = [
  ContractStatus.ACTIVE,
  ContractStatus.UPCOMING_RENEWAL,
  ContractStatus.RENEWAL_REQUESTED,
  ContractStatus.RENEWAL_COMPLETED,
];

export const renewalStatusForActiveContracts: string[] = [
  RenewalStatus.ALERTED,
  RenewalStatus.COMPLETED,
  RenewalStatus.IN_PROGRESS,
  RenewalStatus.WILL_NOT_RENEW,
];

export const RENEWALS = {
  RENEWALS: 'RENEWALS',
};
