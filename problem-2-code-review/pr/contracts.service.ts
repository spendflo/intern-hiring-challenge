// server/src/contracts/contracts.service.ts — new method added

// ... existing service code ...

  async renewContract(
    contractId: string,
    orgId: string,
    renewDto: RenewContractDTO,
  ) {
    const contract = await this.contractsRepository.findById(contractId);

    if (!contract) {
      throw new NotFoundException(`Contract ${contractId} not found`);
    }

    if (contract.status === 'EXPIRED') {
      throw new BadRequestException('Cannot renew an expired contract');
    }

    const newEndDate = new Date(renewDto.newEndDate);

    const updatedContract = await this.contractsRepository.renewContract(
      contractId,
      {
        endDate: newEndDate,
        startDate: new Date(),
        status: 'ACTIVE',
        renewalStatus: 'COMPLETED',
        totalCost: renewDto.updatedAnnualCost,
        billingFrequency: renewDto.billingFrequency || contract.billingFrequency,
        renewalNotes: renewDto.notes,
        renewedAt: new Date(),
      },
    );

    this.logger.log(`Contract ${contractId} renewed successfully for org ${orgId}`);

    return {
      id: updatedContract._id,
      status: updatedContract.status,
      endDate: updatedContract.endDate,
      totalCost: updatedContract.totalCost,
    };
  }
