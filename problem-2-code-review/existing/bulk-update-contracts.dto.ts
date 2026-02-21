// server/src/dto/contracts/bulk-update-contracts.dto.ts

import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { TABLE_LIMIT } from '../../data-access/helpers/query-helper.service';
import { IsObjectId } from '../../decorators/validators/is-object-id.decorators';
import { HelpersService } from '../../helpers/helpers.service';
import * as _ from 'lodash';

export class BulkUpdateContractsDTO {
  @IsArray()
  @IsObjectId({ each: true })
  @IsNotEmpty()
  @Transform((object) => _.uniqWith(object.value, (prev, curr) => prev.toString() === curr.toString()), {
    toClassOnly: true,
  })
  @ArrayMinSize(2)
  @ArrayMaxSize(TABLE_LIMIT)
  ids: string[];

  @IsObjectId()
  @IsOptional()
  ownerId: string;

  @IsArray()
  @IsOptional()
  @Transform((object) => _.map(object.value, (value) => HelpersService.decodeEntities(value)), {
    toClassOnly: true,
  })
  @IsString({ each: true })
  tags: string[];

  @IsBoolean()
  @IsOptional()
  inSpendfloPipeline: boolean;

  @IsBoolean()
  @IsOptional()
  isProcuredBySpendflo: boolean;

  @IsString()
  @IsIn(['UPDATE', 'DELETE'])
  operation: string;
}
