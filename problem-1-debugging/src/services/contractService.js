const { Contract, ContractStatus, ContractEvents } = require('../models/contract');

// event store — in production this would go to the database
const eventLog = [];

function emitEvent(event) {
  eventLog.push({
    ...event,
    timestamp: new Date(),
  });
}

function getEvents() {
  return eventLog;
}

async function createContract(data, user) {
  const contract = new Contract({
    ...data,
    organizationId: user.organizationId,
    owner: user.id,
    status: ContractStatus.ACTIVE,
  });

  await contract.save();

  emitEvent({
    type: ContractEvents.CONTRACT_CREATED,
    contractId: contract._id,
    organizationId: user.organizationId,
    performedBy: user.id,
    details: { vendorName: data.vendorName },
  });

  return contract;
}

async function renewContract(contractId, renewData) {
  const contract = await Contract.findById(contractId);

  if (!contract) {
    const error = new Error('Contract not found');
    error.status = 404;
    throw error;
  }

  if (contract.status === ContractStatus.EXPIRED) {
    const error = new Error('Cannot renew an expired contract');
    error.status = 400;
    throw error;
  }

  contract.endDate = new Date(renewData.newEndDate);
  contract.startDate = new Date();
  contract.totalCost = {
    amount: renewData.updatedCost,
    currency: contract.totalCost.currency,
  };
  contract.status = ContractStatus.ACTIVE;
  contract.renewalNotes = renewData.notes || '';
  contract.renewedAt = new Date();

  if (renewData.billingFrequency) {
    contract.billingFrequency = renewData.billingFrequency;
  }

  await contract.save();

  return contract;
}

async function cancelContract(contractId, cancelData, user) {
  const contract = await Contract.findOne({
    _id: contractId,
    organizationId: user.organizationId,
  });

  if (!contract) {
    const error = new Error('Contract not found');
    error.status = 404;
    throw error;
  }

  contract.status = ContractStatus.CANCELLED;
  contract.cancelledAt = new Date();
  contract.cancelNotes = cancelData.reason || '';

  await contract.save();

  emitEvent({
    type: ContractEvents.CONTRACT_CANCELLED,
    contractId: contract._id,
    organizationId: user.organizationId,
    performedBy: user.id,
    details: { reason: cancelData.reason },
  });

  return contract;
}

module.exports = {
  createContract,
  renewContract,
  cancelContract,
  emitEvent,
  getEvents,
};
