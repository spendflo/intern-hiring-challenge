// dashboard/src/queries/contractV2/contract.mutation.ts

import axios, { type AxiosResponse } from 'axios';
import { useMutation } from 'react-query';
import type { ContractsBulkEditPayloadType } from 'pages/contract-table/types';
import type { LongTermPayloadTypeV2 } from 'pages/contracts-create-v2/factory/long-term/long-term-types';
import type { MonthlyPayloadTypeV2 } from 'pages/contracts-create-v2/factory/monthly/monthly-types';
import {
  ContractEditType,
  type ContractType,
  type ContractUpdatePayloadType,
  type ImportResponseType,
} from 'types/contractsV2';

const cancelContract = (arg: {
  id: string;
  payload: { cancelledComments: string[]; additionalDetails?: string };
}) => {
  return axios.put(`/contracts/${arg.id}/cancel`, {
    ...arg.payload,
  });
};

const addSubscriber = (arg: {
  id: string;
  payload: { userId: string };
}) => {
  return axios.patch(`/contracts/${arg.id}/subscriber`, {
    ...arg.payload,
  });
};

const deleteSubscriber = (arg: { id: string; subscriberId: string }) => {
  return axios.delete(`/contracts/${arg.id}/subscribers/${arg.subscriberId}`);
};

const updateContractOwner = (arg: {
  id: string;
  payload: { userId: string };
}) => {
  return axios.patch(`/contracts/${arg.id}/owner`, {
    ...arg.payload,
  });
};

const updateSpendfloProcurement = (arg: {
  id: string;
  payload: { isProcuredBySpendflo: boolean };
}) => {
  return axios.patch(`/contracts/${arg.id}/spendfloProcurement`, {
    ...arg.payload,
  });
};

const deleteContract = ({ contractId }: { contractId: string }) => {
  const url = `/contracts/${contractId}`;
  return axios.delete(url);
};

const createContract = ({
  payload,
}: {
  payload: LongTermPayloadTypeV2 | MonthlyPayloadTypeV2;
}) => {
  return axios.post('/v2/contracts', { ...payload });
};

const updateContractForRenewal = (args: {
  payload: ContractUpdatePayloadType;
  contractId: string;
}) => {
  const { contractId, payload } = args;
  return axios.put(`/contracts/${contractId}`, {
    ...payload,
    kind: ContractEditType.MINIMAL_UPDATE,
  });
};

export const bulkUpdateContracts = (payload: ContractsBulkEditPayloadType) => {
  return axios.put('/contracts', payload);
};

const editContract = ({
  payload,
}: {
  payload: LongTermPayloadTypeV2 | MonthlyPayloadTypeV2;
}) => {
  return axios.put(`/contracts/${payload.contractId}`, {
    ...payload,
    kind: ContractEditType.FULL_UPDATE,
  });
};

export const useCancelContract = () => useMutation(cancelContract);
export const useAddSubscriber = () => useMutation(addSubscriber);
export const useDeleteSubscriber = () => useMutation(deleteSubscriber);
export const useUpdateContractOwner = () => useMutation(updateContractOwner);
export const useUpdateSpendfloProcurement = () => useMutation(updateSpendfloProcurement);
export const useDeleteContract = () => useMutation(deleteContract);
export const useCreateContract = () => useMutation(createContract);
export const useUpdateContractForRenewal = () => useMutation(updateContractForRenewal);
export const useBulkUpdateContracts = () => useMutation(bulkUpdateContracts);
export const useEditContract = () => useMutation(editContract);
