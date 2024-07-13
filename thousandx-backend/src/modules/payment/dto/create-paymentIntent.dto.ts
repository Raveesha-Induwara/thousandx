import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString } from "class-validator";

export class CreatePaymentIntentDto {
  @ApiProperty()
  @IsNumber()
  amount: number;
}

export class AddPaymentDto {
  @ApiProperty()
  @IsString()
  booking_id: string;

  @ApiProperty()
  @IsString()
  invoice_id: string;

  @ApiProperty()
  @IsNumber()
  amount: number;

  @ApiProperty()
  @IsString()
  paymentMethod:string;
}