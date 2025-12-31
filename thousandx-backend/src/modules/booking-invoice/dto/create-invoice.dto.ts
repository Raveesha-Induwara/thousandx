import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateInvoiceDto {
  @IsString()
  @ApiProperty()
  booking_id: string;

  @IsString()
  @ApiProperty()
  client_id: string;

  @IsString()
  @ApiProperty()
  tasker_id: string;

  @ApiProperty()
  @IsArray()
  items: [
    {
      itemName: string;
      quantity: number;
      unitPrice: number;
    },
  ];

  @IsNumber()
  @ApiProperty()
  SubTotalPrice: number;

  @IsNumber()
  @ApiProperty()
  @IsOptional()
  ServiceFee: number;

  @IsNumber()
  @ApiProperty()
  @IsOptional()
  promoDiscount: number;

  @IsNumber()
  @ApiProperty()
  @IsOptional()
  TotalPrice: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  paymentMethod: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  isPaid: false;
}
