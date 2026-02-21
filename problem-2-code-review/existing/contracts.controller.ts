// server/src/contracts/contracts.controller.ts

import { SessionContextParam } from './../decorators/route/session.decorator';
import {
  Body,
  Controller,
  Delete,
  Get,
  Logger,
  Param,
  Patch,
  Post,
  Put,
  Query,
  Req,
  Res,
  UseInterceptors,
  Version,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiParam, ApiResponse, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { Request, Response } from 'express';
import { CancelContractDTO } from '../dto/contracts/cancel-contract.dto';
import {
  ContractUpsertResponseDTO,
  ContractFormDataResponseDTO,
  ContractPricingDetailsDTO,
  CreateContractBySmartScanDTO,
  CreateContractRequestDTO,
  ContractPricingDetailsDtoV2,
  LinkContractWithRequestDTO,
  LinkRequestsWithContractDTO,
} from '../dto/contracts/create-contract.dto';
import { ContractSearchConfigDto } from '../dto/contracts/search-contracts-request.dto';
import { ContractsSearchDTO, ContractTableResponseDTO } from '../dto/contracts/get-contracts.dto';
import {
  ContractDetailsResponseDTO,
  ContractDetailsWithNegotiationData,
  ContractRelatedLinksDTOV2,
} from '../dto/contracts/get-contract-details.dto';
import { ContractOverviewResponseDTO } from '../dto/contracts/get-contracts-overview.dto';
import { OwnerUpdateDTO } from '../dto/contracts/owner-update.dto';
import { SubscriberUpdateDTO } from '../dto/orders/subscriber-update.dto';
import { TimeLineEventDTO } from '../dto/orders/timeline-event-dto';
import { SessionContext } from '../dto/session-context.dto';
import { TableConfigDTO } from '../dto/table/table-config.dto';
import { ContractsService } from './contracts.service';
import { AuditLogDTO } from '../dto/audit-log.dto';
import { LinkedContractsResponseDTO, LinkedContractsUpdateDTO } from '../dto/contracts/linked-contract-update.dto';
import { ScopedAccessInterceptor } from '../scoped-access/scoped-access.interceptor';
import { ScopedAccess, ScopedAccessAppender } from '../scoped-access/decorator';
import { Contract } from '../schemas/contract.schema';
import {
  InSpendfloPipelineUpdateDTO,
  ProcuredBySpendfloUpdateDTO,
} from '../dto/contracts/update-procured-by-spendflo.dto';
import { ContractLineItemUsageDTO } from '../dto/analytics/usage-for-product.dto';
import { ContractUpdateDTO } from '../dto/contracts/update-contract.dto';
import { BulkUpdateContractsDTO } from '../dto/contracts/bulk-update-contracts.dto';
import { Roles } from '../decorators/route/roles.decorators';
import { UserRoles } from '../schemas/user.schema';
import { VendorDetailsUpdateDto } from '../dto/contracts/vendor-details-update.dto';
import { CONTRACT_EDIT_KIND, RENEWALS } from './contracts.constants';
import { ContractCustomerOrgResponseDTO } from '../dto/contracts/get-contracts-customer-org.dto';
import { RolesGuard } from '../interceptors/roles.guard';
import { ScopedAccesses } from '../schemas/whoami.schema';
import { OrGuard } from '../interceptors/or.guard';
import { ScopedAccessGuard } from '../scoped-access/scoped-access.guard';
import { UpdateRenewalsDTO } from '../dto/contracts/renewal-update.dto';
import { UploadedDocumentsDTO } from '../dto/get-complete-questionnaire.dto';

@ApiBearerAuth()
@ApiSecurity('Api-Key')
@ApiTags('Contracts')
@Controller('contracts')
@UseInterceptors(ScopedAccessInterceptor)
export class ContractsController {
  private logger = new Logger(ContractsController.name);
  constructor(private readonly contractsService: ContractsService) {}

  @Post()
  async create(
    @Body() createContractDTO: CreateContractRequestDTO,
    @Req() request: Request,
  ): Promise<ContractUpsertResponseDTO> {
    const sessionContext = request['session-context'] as SessionContext;
    return await this.contractsService.createContractV1(
      createContractDTO,
      sessionContext.user,
      sessionContext.sessionOrganization,
      sessionContext.timezone,
    );
  }

  @Get('/list/:type')
  @ApiResponse({
    status: 200,
    description: 'Contract list response',
    type: ContractTableResponseDTO,
  })
  async get(
    @Param('type') type: string,
    @Query() tableConfig: TableConfigDTO,
    @Req() request: Request,
    @SessionContextParam() timezoneContext: SessionContext,
  ): Promise<ContractTableResponseDTO> {
    const sessionContext = request['session-context'] as SessionContext;
    const orgId = sessionContext.sessionOrganization.id;
    const limit = tableConfig.paging?.limit ? tableConfig.paging?.limit : 50;

    return await this.contractsService.find(
      orgId,
      sessionContext.user,
      tableConfig.filters,
      tableConfig.paging?.lastItemId,
      tableConfig.search,
      tableConfig.sort?.key,
      tableConfig.sort?.order,
      tableConfig.paging?.lastSortId,
      limit,
      type,
      null,
      timezoneContext.timezone,
    );
  }

  @Put()
  async bulkUpdate(@Body() updateDto: BulkUpdateContractsDTO, @Req() request: Request): Promise<void> {
    const sessionContext = request['session-context'] as SessionContext;
    return this.contractsService.bulkUpdate(sessionContext.sessionOrganization, updateDto, sessionContext.user);
  }

  @UseGuards(RolesGuard)
  @Roles(UserRoles.SUPERADMIN)
  @Get(':contractId/organization-name')
  async getContractCustomerOrg(@Param('contractId') contractId: string): Promise<ContractCustomerOrgResponseDTO> {
    return await this.contractsService.getContractCustomerOrg(contractId);
  }

  @ScopedAccessAppender({
    resource: Contract.name,
    param: 'contractId',
  })
  @Roles(UserRoles.SUPERADMIN, UserRoles.ADMIN)
  @ScopedAccess({
    resource: Contract.name,
    accesors: [ScopedAccesses.VendorOwner, ScopedAccesses.ContractOwner, ScopedAccesses.Subscriber],
    param: 'contractId',
  })
  @UseGuards(OrGuard([RolesGuard, ScopedAccessGuard]))
  @Get(':contractId/overview')
  async getContractOverview(
    @Param('contractId') contractId: string,
    @Req() request: Request,
  ): Promise<ContractOverviewResponseDTO> {
    const sessionContext = request['session-context'] as SessionContext;
    const orgId = sessionContext.sessionOrganization.id;
    const user = sessionContext.user;
    return await this.contractsService.getContractOverview(orgId, contractId, user);
  }

  @Get(':contractId/details')
  @Roles(UserRoles.SUPERADMIN, UserRoles.ADMIN)
  @ScopedAccess({
    resource: Contract.name,
    accesors: [ScopedAccesses.VendorOwner, ScopedAccesses.ContractOwner, ScopedAccesses.Subscriber],
    param: 'contractId',
  })
  @UseGuards(OrGuard([RolesGuard, ScopedAccessGuard]))
  async getContractDetails(
    @Param('contractId') contractId: string,
    @Req() request: Request,
  ): Promise<ContractDetailsResponseDTO> {
    const sessionContext = request['session-context'] as SessionContext;
    const orgId = sessionContext.sessionOrganization.id;
    return await this.contractsService.getContractDetails(orgId, contractId);
  }

  @Get(':contractId/pricing-license-details')
  @Roles(UserRoles.SUPERADMIN, UserRoles.ADMIN)
  @ScopedAccess({
    resource: Contract.name,
    accesors: [ScopedAccesses.VendorOwner, ScopedAccesses.ContractOwner, ScopedAccesses.Subscriber],
    param: 'contractId',
  })
  @UseGuards(OrGuard([RolesGuard, ScopedAccessGuard]))
  async getContractPricingAndLicenseDetails(
    @Param('contractId') contractId: string,
    @Req() request: Request,
  ): Promise<(ContractPricingDetailsDTO | ContractPricingDetailsDtoV2)[]> {
    const sessionContext = request['session-context'] as SessionContext;
    const orgId = sessionContext.sessionOrganization.id;
    return this.contractsService.getContractPricingAndLicenseDetails(orgId, contractId);
  }

  @Put(':contractId')
  async updateContractIntakeFormDetails(
    @Body() updateContractDTO: CreateContractBySmartScanDTO | ContractUpdateDTO,
    @Req() request: Request,
    @Param('contractId') contractId: string,
  ): Promise<void | ContractUpsertResponseDTO> {
    const sessionContext = request['session-context'] as SessionContext;
    if (updateContractDTO.kind === CONTRACT_EDIT_KIND.FULL_UPDATE) {
      return await this.contractsService.updateContractIntakeFormDetails(
        updateContractDTO as CreateContractBySmartScanDTO,
        sessionContext.user,
        sessionContext.sessionOrganization,
        contractId,
        sessionContext.timezone,
      );
    } else if (updateContractDTO.kind === CONTRACT_EDIT_KIND.MINIMAL_UPDATE) {
      return this.contractsService.updateContractDetails(contractId, updateContractDTO as ContractUpdateDTO);
    }
  }

  @Roles(UserRoles.ADMIN)
  @Put(':contractId/custom-notifications')
  async updateNotificationIntervalInDaysForContract(
    @Param('contractId') contractId: string,
    @Body() notificationIntervalInDays: number[],
    @SessionContextParam() sessionContext: SessionContext,
  ): Promise<void> {
    const orgId = sessionContext.sessionOrganization.id;
    return this.contractsService.updateNotificationIntervalsForContract(orgId, contractId, notificationIntervalInDays);
  }

  @Put(':contractId/documents')
  async submitUploadedDocuments(
    @Param('contractId') contractId: string,
    @Body() documentSubmitDTO: ContractDocumentsSubmitRequestDTO,
    @Req() request: Request,
  ): Promise<void> {
    const sessionContext = request['session-context'] as SessionContext;
    const orgId = sessionContext.sessionOrganization.id;
    const user = sessionContext.user;
    return this.contractsService.submitUploadedDocuments(orgId, user, contractId, documentSubmitDTO);
  }

  @Roles(UserRoles.ADMIN, UserRoles.SUPERADMIN)
  @Delete(':contractId/documents/:documentId')
  async deleteSubmittedDocument(
    @Param('contractId') contractId: string,
    @Param('documentId') documentId: string,
    @SessionContextParam() sessionContext: SessionContext,
  ): Promise<void> {
    const orgId = sessionContext.sessionOrganization.id;
    return this.contractsService.deleteSubmittedDocument(contractId, documentId, orgId);
  }

  @Put(':contractId/cancel')
  async cancelContract(
    @Param('contractId') contractId: string,
    @Body() body: CancelContractDTO,
    @Req() request: Request,
  ): Promise<void> {
    const sessionContext = request['session-context'] as SessionContext;
    await this.contractsService.cancelContract(
      contractId,
      body,
      sessionContext.user,
      sessionContext.sessionOrganization,
    );
  }

  @Get(':contractId/contract-timeline')
  @ApiParam({ name: 'contractId', required: true })
  @Roles(UserRoles.SUPERADMIN, UserRoles.ADMIN)
  @ScopedAccess({
    resource: Contract.name,
    accesors: [ScopedAccesses.VendorOwner, ScopedAccesses.ContractOwner, ScopedAccesses.Subscriber],
    param: 'contractId',
  })
  @UseGuards(OrGuard([RolesGuard, ScopedAccessGuard]))
  getProcurementTimeline(
    @Param('contractId') contractId: string,
    @Req() request: Request,
  ): Promise<TimeLineEventDTO[]> {
    const sessionContext = request['session-context'] as SessionContext;
    return this.contractsService.getContractTimeline(contractId, sessionContext.timezone);
  }

  @Get(':contractId/audit-log')
  @ApiParam({ name: 'contractId', required: true })
  @Roles(UserRoles.SUPERADMIN, UserRoles.ADMIN)
  @ScopedAccess({
    resource: Contract.name,
    accesors: [ScopedAccesses.VendorOwner, ScopedAccesses.ContractOwner, ScopedAccesses.Subscriber],
    param: 'contractId',
  })
  @UseGuards(OrGuard([RolesGuard, ScopedAccessGuard]))
  getAuditLogs(@Param('contractId') contractId: string, @Req() request: Request): Promise<AuditLogDTO[]> {
    const sessionContext = request['session-context'] as SessionContext;
    return this.contractsService.getAuditLogs(contractId, sessionContext.timezone);
  }

  @Patch(':contractId/owner')
  updateOwner(@Param('contractId') contractId: string, @Body() body: OwnerUpdateDTO, @Req() request: Request): void {
    const sessionContext = request['session-context'] as SessionContext;
    this.contractsService.updateOwner(contractId, body, sessionContext.user, sessionContext.sessionOrganization);
  }

  @Delete(':contractId')
  @ApiParam({ name: 'contractId', required: true })
  deleteContract(@Param('contractId') contractId: string, @Req() request: Request): Promise<void> {
    const sessionContext = request['session-context'] as SessionContext;
    return this.contractsService.deleteContract(contractId, sessionContext.user, sessionContext.sessionOrganization);
  }

  @Patch(':contractId/spendfloProcurement')
  @ApiParam({ name: 'contractId', required: true })
  async updateIsProcuredBySpendflo(
    @Param('contractId') contractId: string,
    @Body() body: ProcuredBySpendfloUpdateDTO,
  ): Promise<void> {
    return this.contractsService.updateIsProcuredBySpendflo(contractId, body.isProcuredBySpendflo);
  }

  @Post(':contractId/link')
  async completeRequestAndLinkContract(
    @Param('contractId') contractId: string,
    @Body() body: LinkContractWithRequestDTO,
  ): Promise<void> {
    return this.contractsService.completeRequestAndLinkContract(
      contractId,
      body.sourceableId,
      body.workflowTaskId,
      body.completeRequest,
      body.sourceableType,
    );
  }

  @Patch(':contractId/renewals')
  async updateRenewalAction(
    @Param('contractId') contractId: string,
    @Body() updateDto: UpdateRenewalsDTO,
    @SessionContextParam() sessionContext: SessionContext,
  ): Promise<void> {
    return this.contractsService.updateRenewals({
      contractId,
      organizationId: sessionContext.sessionOrganization.id,
      updateDto,
      user: sessionContext.user,
    });
  }

  @Get(':contractId/presigned-documents')
  @Roles(UserRoles.SUPERADMIN, UserRoles.ADMIN)
  @ScopedAccess({
    resource: Contract.name,
    accesors: [ScopedAccesses.VendorOwner, ScopedAccesses.ContractOwner, ScopedAccesses.Subscriber],
    param: 'contractId',
  })
  @UseGuards(OrGuard([RolesGuard, ScopedAccessGuard]))
  async getPreSignedDocuments(
    @Param('contractId') contractId: string,
    @Req() request: Request,
  ): Promise<UploadedDocumentsDTO[]> {
    const sessionContext = request['session-context'] as SessionContext;
    const orgId = sessionContext.sessionOrganization.id;
    return await this.contractsService.getPreSignedDocuments(orgId, contractId);
  }
}
