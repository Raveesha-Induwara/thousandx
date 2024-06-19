import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsNumber } from "class-validator";

export class UpdateQuotationDto {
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
