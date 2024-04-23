import { ApiProperty } from "@nestjs/swagger";
import {  IsBoolean, IsDefined, IsOptional, IsString } from "class-validator";

export class CreateBookingDto {
  @IsOptional()
  status?= "ongoing";

  @IsOptional()
  @IsOptional()
  @IsBoolean()
  isAccepted?: boolean = false;

  @ApiProperty()
  @IsString()
  clientID: string;

  @ApiProperty()
  @IsString()
  taskerID: string;

  @ApiProperty()
  @IsString()
  jobDescription: string;

  @ApiProperty()
  @IsString()
  scheduledDate: string;

  @ApiProperty()
  @IsString()
  timeSlot: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  clientAddress?: string;

  @ApiProperty()
  @IsString()
  paymentMethod: string;
}