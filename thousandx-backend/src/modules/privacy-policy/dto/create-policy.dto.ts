import { ApiProperty } from "@nestjs/swagger";

export class CreatePolicyDto {
  @ApiProperty({ description: "Title of the policy" })
  readonly title: string;

  @ApiProperty({ description: "Text content of the policy", type: [String] })
  readonly data: string[];
}
