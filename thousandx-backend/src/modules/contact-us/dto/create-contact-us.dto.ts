import { ApiProperty } from "@nestjs/swagger";

export class CreateContactsDto {
  @ApiProperty({ description: "Title of contact info" })
  readonly title: string;

  @ApiProperty({ description: "Contact us data", type: [String] })
  readonly data: string[];
}
