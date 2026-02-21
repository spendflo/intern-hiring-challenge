// server/src/contracts/contracts.controller.ts — new code added to existing controller

// ... existing imports ...
import { RenewContractDTO } from '../dto/contracts/renew-contract.dto';

// ... existing controller code ...

  // ---- NEW CODE STARTS HERE ----

  @Post(':contractId/renew')
  async renewContract(
    @Param('contractId') contractId: string,
    @Body() renewDto: RenewContractDTO,
    @Req() request: Request,
  ): Promise<any> {
    const sessionContext = request['session-context'] as SessionContext;
    const orgId = sessionContext.sessionOrganization.id;

    const result = await this.contractsService.renewContract(
      contractId,
      orgId,
      renewDto,
    );

    return result;
  }

  // ---- NEW CODE ENDS HERE ----
