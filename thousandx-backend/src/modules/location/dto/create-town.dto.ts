import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class CreateDistrictDto {
  @IsString()
  @ApiProperty({
    description: "District name",
  })
  districtName: string;
}

export class CreateTownDto {
  @IsString()
  @ApiProperty({
    description: "District name",
  })
  districtName: string;

  @IsString()
  @ApiProperty({
    description: "City name",
  })
  townName: string;
}
