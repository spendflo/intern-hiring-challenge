import { IsDateString, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class RenewContractDTO {
  @IsDateString()
  newEndDate: string;

  @IsNumber()
  @Min(0)
  updatedAnnualCost: number;

  @IsString()
  @IsOptional()
  notes: string;

  @IsString()
  @IsOptional()
  billingFrequency: string;
}
