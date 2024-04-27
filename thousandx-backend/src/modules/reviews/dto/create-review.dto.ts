import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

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
  @IsString()
  rate: string;

  @ApiProperty()
  @IsString()
  date: string;
}
