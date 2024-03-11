import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsOptional, IsString } from "class-validator";
import { SubCategoryDocument } from "../schema/service.schema";

export class CreateCategoryDto {
  @ApiProperty()
  @IsNumber()
  category_id: number;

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
