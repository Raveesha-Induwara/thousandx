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
  clientID: string;

  @ApiProperty()
  @IsString()
  taskerID: string;

  @ApiProperty()
  @IsNumber()
  amount: number;
}