import {
  IsJWT,
  IsNotEmpty,
  IsOptional,
  MaxLength,
  ValidateNested,
} from "class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { Client } from "../../user/schemas/client.schema";

export class LoginRequestDto {
  @IsNotEmpty()
  @MaxLength(12)
  @ApiProperty({
    description: "The mobileNo of user",
  })
  mobileNo: string;
}

export class LoginTokens {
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

export class LoginResponseDto {
  @IsOptional()
  @ValidateNested()
  @Type(() => LoginTokens)
  @ApiProperty({
    description: "The tokens",
  })
  tokens?: LoginTokens;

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

export class RefreshTokenRequestDto {
  @IsJWT()
  @ApiProperty({
    description: "The refresh token",
  })
  refreshToken: string;
}

// export type AuthUser = {
//   id: string;
//   firstName: string;
//   lastName: string;
//   name: string;
//   picture: string;
//   status: string;
//   email: string;
//   // roles: Role[];
//   iat: number;
//   exp: number;
//   iss: string;
//   sub: string;
// };

// export type AuthRequest = Omit<Request, "user"> & { user: AuthUser };