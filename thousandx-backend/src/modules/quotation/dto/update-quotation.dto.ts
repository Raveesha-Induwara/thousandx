
import { IsArray, IsNumber, IsOptional, IsString } from "class-validator";

export class UpdateQuotationDto {
  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsArray()
  items?: [
    {
      itemName: string;
      quantity: number;
      unitPrice: number;
    },
  ];

  @IsOptional()
  @IsNumber()
  SubTotalPrice?: number;

  @IsOptional()
  @IsNumber()
  ServiceFee?: number;

  @IsOptional()
  @IsNumber()
  promoDiscount?: number;

  @IsOptional()
  @IsNumber()
  TotalPrice?: number;
}
