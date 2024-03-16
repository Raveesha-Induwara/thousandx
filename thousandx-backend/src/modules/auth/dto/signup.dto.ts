import {
  IsJWT,
  IsNotEmpty,
  IsOptional,
  Length,
  ValidateNested,
} from "class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { Client } from "../../user/schemas/client.schema";

export class SignUpRequestDto {
  @IsNotEmpty()
  @ApiProperty({
    description: "The name of user",
  })
  username: string;

  @IsNotEmpty()
  @Length(10, 11)
  @ApiProperty({
    description: "The mobileNo of user",
  })
  mobileNo: string;
}

export class SignUpTokens {
  @IsJWT()
  @ApiProperty({
    description: "The access token",
  })
  accessToken: string;

  // @IsJWT()
  // @ApiProperty({
  //   description: "The refresh token",
  // })
  // refreshToken: string;
}

export class SignUpResponseDto {
  @IsOptional()
  @ValidateNested()
  @Type(() => SignUpTokens)
  @ApiProperty({
    description: "The tokens",
  })
  tokens?: SignUpTokens;

  @IsOptional()
  @ValidateNested()
  @Type(() => Client)
  @ApiProperty({
    description: "The user",
  })
  user: Client;

  @ApiProperty({
    description: "The status of login request",
  })
  status?: string;
}
