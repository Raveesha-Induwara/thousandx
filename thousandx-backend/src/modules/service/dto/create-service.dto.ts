import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString } from "class-validator";

export class CreateServiceDto {
  @ApiProperty()
  @IsString()
  serviceProviderID: string;

  @ApiProperty()
  @IsString()
  category: string;

  @ApiProperty()
  @IsString()
  subServiceCategory: string;

  @ApiProperty()
  @IsNumber()
  noOfReviews: number;

  @ApiProperty()
  @IsString()
  rating: string;
}
