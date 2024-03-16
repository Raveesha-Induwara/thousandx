import { ApiProperty } from "@nestjs/swagger";
import { IsObject, IsOptional, IsString } from "class-validator";

export class UpdateCategoryDto {
  @ApiProperty()
  @IsOptional()
  @IsString()
  category: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  iconName: string;

  @ApiProperty()
  @IsOptional()
  @IsObject()
  subCategory: object;
}
