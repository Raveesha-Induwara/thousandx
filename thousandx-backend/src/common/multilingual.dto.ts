import { IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class MultilingualDto {
  @IsString()
  @ApiProperty({
    description: 'The English value',
  })
  en: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    description: 'The Sinhala value',
  })
  si?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    description: 'The Tamil value',
  })
  ta?: string;
}
