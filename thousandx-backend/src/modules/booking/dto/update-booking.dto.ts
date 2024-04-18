import { IsOptional, IsString } from "class-validator";

export class UpdateBookingDto {
  @IsOptional()
  @IsString()
  status?: string;

  // @IsString()
  // @IsOptional()
  // clientName?:string;

  // @IsString()
  // @IsOptional()
  // taskerName?:string;

  // @IsString()
  // @IsOptional()
  // serviceMainCategory?:string;

  // @IsString()
  // @IsOptional()
  // serviceSubCategory?:string;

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
  invoiceId?: string;
}
