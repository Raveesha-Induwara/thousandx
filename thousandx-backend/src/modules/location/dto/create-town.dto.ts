import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString } from "class-validator";

export class CreateDistrictDto {
  @ApiProperty()
  @IsNumber()
  districtID: number;

  @ApiProperty()
  @IsString()
  districtName: string;
}

export class CreateTownDto {
  @ApiProperty()
  @IsString()
  districtName: string;

  @ApiProperty()
  @IsString()
  townName: string;
}
