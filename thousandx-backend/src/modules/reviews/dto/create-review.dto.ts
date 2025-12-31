import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString } from "class-validator";

export class CreateReviewDto {
  @ApiProperty()
  @IsString()
  taskerID: string;

  @ApiProperty()
  @IsString()
  bookingID: string;

  @ApiProperty()
  @IsString()
  clientID: string;

  @ApiProperty()
  @IsString()
  comment: string;

  @ApiProperty()
  @IsNumber()
  rate: number;
}

export class UpdateReviewDto {
  @ApiProperty()
  @IsString()
  _id: string;

  @ApiProperty()
  @IsString()
  comment: string;

  @ApiProperty()
  @IsNumber()
  rate: number;
}
