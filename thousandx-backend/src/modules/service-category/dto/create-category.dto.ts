import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";
import { SubCategoryDocument } from "../../db-module/schemas/service-category.schema";

export class CreateCategoryDto {
  @ApiProperty()
  @IsString()
  category: string;

  @ApiProperty()
  @IsString()
  iconName: string;

  @ApiProperty()
  @IsOptional()
  subCategory: Array<SubCategoryDocument>;
}
