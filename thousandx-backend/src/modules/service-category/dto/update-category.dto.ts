import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsOptional, IsString } from "class-validator";

export class UpdateCategoryDto {
  @IsString()
  @ApiProperty({
    description: "Main category name",
  })
  category: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Icon name of the category",
  })
  iconName: string;

  @IsOptional()
  @IsArray()
  @ApiProperty({
    description: "Sub category object array",
  })
  sub_category: Array<Object>;
}
