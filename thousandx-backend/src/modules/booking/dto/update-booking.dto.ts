import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsOptional, IsString } from "class-validator";

export class UpdateBookingDto {
  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsBoolean()
  isAccepted?: boolean;

  @IsString()
  @IsOptional()
  jobDescription?: string;

  @IsString()
  @IsOptional()
  scheduledDate?: string;

  @IsString()
  @IsOptional()
  timeSlot?: string;

  @IsString()
  @IsOptional()
  clientAddress?: string;

  @IsString()
  @IsOptional()
  invoiceID?: string;

  @IsString()
  @IsOptional()
  quotation_id?: string;

  @IsString()
  @IsOptional()
  acceptedDate?: string;
}

export class GetBookingDate {
  @ApiProperty()
  @IsString()
  id: string;

  @ApiProperty()
  @IsString()
  date: string;
}
