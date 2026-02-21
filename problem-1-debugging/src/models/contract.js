const mongoose = require('mongoose');

const ContractStatus = Object.freeze({
  COMMENCING_SOON: 'COMMENCING_SOON',
  ACTIVE: 'ACTIVE',
  UPCOMING_RENEWAL: 'UPCOMING_RENEWAL',
  RENEWAL_REQUESTED: 'RENEWAL_REQUESTED',
  RENEWAL_COMPLETED: 'RENEWAL_COMPLETED',
  EXPIRED: 'EXPIRED',
  CANCELLED: 'CANCELLED',
  INCOMPLETE: 'INCOMPLETE',
});

const BillingFrequency = Object.freeze({
  MONTHLY: 'MONTHLY',
  QUARTERLY: 'QUARTERLY',
  HALF_YEARLY: 'HALF_YEARLY',
  ANNUAL: 'ANNUAL',
  UPFRONT: 'UPFRONT',
  OTHER: 'OTHER',
});

const ContractEvents = Object.freeze({
  CONTRACT_CREATED: 'CONTRACT_CREATED',
  CONTRACT_UPDATED: 'CONTRACT_UPDATED',
  CONTRACT_RENEWED: 'CONTRACT_RENEWED',
  CONTRACT_CANCELLED: 'CONTRACT_CANCELLED',
  OWNER_CHANGED: 'OWNER_CHANGED',
});

const contractSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      index: true,
    },
    vendorName: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(ContractStatus),
      default: ContractStatus.INCOMPLETE,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    totalCost: {
      amount: { type: Number, required: true },
      currency: { type: String, required: true, default: 'USD' },
    },
    billingFrequency: {
      type: String,
      enum: Object.values(BillingFrequency),
      default: BillingFrequency.ANNUAL,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    renewalNotes: String,
    renewedAt: Date,
    cancelledAt: Date,
    cancelNotes: String,
  },
  { timestamps: true }
);

const Contract = mongoose.model('Contract', contractSchema);

module.exports = {
  Contract,
  ContractStatus,
  BillingFrequency,
  ContractEvents,
};
