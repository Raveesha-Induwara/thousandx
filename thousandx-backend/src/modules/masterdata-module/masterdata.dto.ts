import { IsNumberString, IsObject, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import {MultilingualDto} from "../../common/multilingual.dto";

export class MasterDataCreateRequestDto {
  @IsObject()
  @Type(() => MultilingualDto)
  @ValidateNested()
  @ApiProperty({
    description: 'The master data name',
  })
  name: MultilingualDto;

  @IsNumberString()
  @ApiProperty({
    description: 'The master data type',
    example: '1',
  })
  type: string;

  @IsObject()
  @IsOptional()
  @ApiProperty({
    description: 'The master data custom data',
  })
  data: Record<string, any>;
}

export class MasterDataDto extends MasterDataCreateRequestDto {
  @IsNumberString()
  @ApiProperty({
    description: 'The master data ID',
    example: '1',
  })
  _id: string;

  @IsString()
  @ApiProperty({
    description: 'The status',
    example: 'Active',
  })
  status: string;
}
