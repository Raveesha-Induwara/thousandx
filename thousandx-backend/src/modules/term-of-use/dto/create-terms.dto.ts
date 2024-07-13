import { ApiProperty } from "@nestjs/swagger";

export class CreateTermsDto {
  @ApiProperty({ description: "Title of the terms" })
  readonly title: string;

  @ApiProperty({ description: "Text content of the terms", type: [String] })
  readonly data: string[];
}
