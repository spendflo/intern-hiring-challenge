// server/src/schemas/contract.schema.ts

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as mongooseSchema, Types } from 'mongoose';
import { Double } from 'mongodb';
import { MoneyEntity } from './money-entity.schema';

export type ContractDocument = Contract & Document;

export const defaultRenewalNotificationDays = [3, 30, 60, 120];

export const ContractTypes = Object.freeze({
  LONG_TERM: 'LONG_TERM',
  MONTHLY: 'MONTHLY',
});

export const BillingFrequency = Object.freeze({
  MONTHLY: 'MONTHLY',
  QUARTERLY: 'QUARTERLY',
  HALF_YEARLY: 'HALF_YEARLY',
  ANNUAL: 'ANNUAL',
  UPFRONT: 'UPFRONT',
  OTHER: 'OTHER',
});

export const ContractStatus = Object.freeze({
  COMMENCING_SOON: 'COMMENCING_SOON',
  ACTIVE: 'ACTIVE',
  UPCOMING_RENEWAL: 'UPCOMING_RENEWAL',
  RENEWAL_REQUESTED: 'RENEWAL_REQUESTED',
  RENEWAL_COMPLETED: 'RENEWAL_COMPLETED',
  EXPIRED: 'EXPIRED',
  CANCELLED: 'CANCELLED',
  INCOMPLETE: 'INCOMPLETE',
});

export const RenewalStatus = Object.freeze({
  NOT_STARTED: 'NOT_STARTED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  ALERTED: 'ALERTED',
  WILL_NOT_RENEW: 'WILL_NOT_RENEW',
  NOT_APPLICABLE: 'NOT_APPLICABLE',
});

export const PaymentTerms = Object.freeze({
  DUE_UPON_RECEIPT: 'DUE_UPON_RECEIPT',
  NET_7: 'NET_7',
  NET_15: 'NET_15',
  NET_30: 'NET_30',
  NET_45: 'NET_45',
  NET_60: 'NET_60',
  NET_90: 'NET_90',
  OTHER: 'OTHER',
});

export class CurrencyValue {
  @Prop({ type: Double })
  raw: number;

  @Prop()
  formatted: string;
}

@Schema({ timestamps: true })
export class Contract {
  @Prop({ type: mongooseSchema.Types.ObjectId, ref: 'Organization', required: true })
  organization: Types.ObjectId;

  @Prop()
  status: string;

  @Prop()
  renewalStatus: string;

  @Prop()
  type: string;

  @Prop()
  startDate: Date;

  @Prop()
  endDate: Date;

  @Prop({ type: MoneyEntity })
  totalCost: MoneyEntity;

  @Prop()
  billingFrequency: string;

  @Prop({ type: mongooseSchema.Types.ObjectId, ref: 'User' })
  owner: Types.ObjectId;

  @Prop({ type: [{ type: mongooseSchema.Types.ObjectId, ref: 'User' }] })
  subscribers: Types.ObjectId[];

  @Prop()
  isAutoRenewable: boolean;

  @Prop()
  autoRenewalDate: Date;

  @Prop()
  renewalNotes: string;

  @Prop()
  renewedAt: Date;

  @Prop({ type: [String] })
  tags: string[];

  @Prop()
  isProcuredBySpendflo: boolean;

  @Prop()
  inSpendfloPipeline: boolean;

  @Prop({ type: [Number], default: defaultRenewalNotificationDays })
  notificationIntervalInDays: number[];
}

export const ContractSchema = SchemaFactory.createForClass(Contract);
