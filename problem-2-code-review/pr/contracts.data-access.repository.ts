// server/src/data-access/repositories/contracts.data-access.repository.ts — new method added

// ... existing repository code ...

  async renewContract(contractId: string, updateData: any) {
    const result = await this.contractModel.findOneAndUpdate(
      { _id: contractId },
      {
        $set: {
          endDate: updateData.endDate,
          startDate: updateData.startDate,
          status: updateData.status,
          renewalStatus: updateData.renewalStatus,
          'costDetails.totalCost': updateData.totalCost,
          billingFrequency: updateData.billingFrequency,
          renewalNotes: updateData.renewalNotes,
          renewedAt: updateData.renewedAt,
        },
      },
      { new: true },
    );

    return result;
  }
