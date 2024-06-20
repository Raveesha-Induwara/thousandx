import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsNumber, IsString } from "class-validator";

export class CreateQuotationDto {
  @ApiProperty()
  @IsString()
  booking_id: string;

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
