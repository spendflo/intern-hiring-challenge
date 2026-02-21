// server/src/contracts/contracts.controller.spec.ts — new test

describe('renewContract', () => {
  it('should renew a contract successfully', async () => {
    const mockContract = {
      _id: '507f1f77bcf86cd799439011',
      status: 'ACTIVE',
      endDate: new Date('2025-12-31'),
      totalCost: 50000,
    };

    const renewDto = {
      newEndDate: '2026-12-31',
      updatedAnnualCost: 55000,
      notes: 'Annual renewal with 10% increase',
    };

    jest.spyOn(contractsService, 'renewContract').mockResolvedValue({
      id: mockContract._id,
      status: 'ACTIVE',
      endDate: new Date('2026-12-31'),
      totalCost: 55000,
    });

    const request = {
      'session-context': {
        sessionOrganization: { id: 'org-123' },
        user: { id: 'user-456', role: 'ADMIN' },
        timezone: 'America/Los_Angeles',
      },
    } as any;

    const result = await controller.renewContract(
      '507f1f77bcf86cd799439011',
      renewDto as any,
      request,
    );

    expect(result.status).toBe('ACTIVE');
    expect(result.totalCost).toBe(55000);
    expect(contractsService.renewContract).toHaveBeenCalledWith(
      '507f1f77bcf86cd799439011',
      'org-123',
      renewDto,
    );
  });
});
