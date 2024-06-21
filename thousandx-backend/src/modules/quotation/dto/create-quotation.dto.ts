import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateQuotationDto {
  @ApiProperty()
  @IsString()
  booking_id: string;

  @IsOptional()
  status?: string = "Pending";

  @ApiProperty()
  @IsArray()
  items: [
    {
      itemName: string;
      quantity: number;
      unitPrice: number;
    },
  ];

  @ApiProperty()
  @IsNumber()
  SubTotalPrice: number;

  @ApiProperty()
  @IsNumber()
  ServiceFee: number;

  @ApiProperty()
  @IsNumber()
  promoDiscount: number;

  @ApiProperty()
  @IsNumber()
  TotalPrice: number;
}
