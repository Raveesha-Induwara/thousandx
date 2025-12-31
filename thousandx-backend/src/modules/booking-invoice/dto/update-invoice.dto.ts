import { ApiProperty } from "@nestjs/swagger";
import {
  IsArray,
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString,
} from "class-validator";

export class UpdateInvoiceDto {
  toJSON():
    | import("../../db-module/schemas/booking-invoice.schema").BookingInvoice
    | PromiseLike<
        import("../../db-module/schemas/booking-invoice.schema").BookingInvoice
      > {
    throw new Error("Method not implemented.");
  }

  @ApiProperty()
  @IsOptional()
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
  @IsOptional()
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

  @IsString()
  @ApiProperty()
  @IsOptional()
  paymentMethod: string;

  @IsBoolean()
  @ApiProperty()
  @IsOptional()
  isPaid: boolean;
}
