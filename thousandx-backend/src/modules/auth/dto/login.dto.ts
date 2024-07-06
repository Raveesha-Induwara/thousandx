import {IsEmail, IsJWT, IsOptional, IsPhoneNumber, IsString, ValidateNested,} from "class-validator";
import {ApiProperty} from "@nestjs/swagger";
import {Type} from "class-transformer";

export class AdminLoginRequestDto {
  @IsEmail()
  @ApiProperty({
    description: "The email of user",
  })
  email: string;

  @IsString()
  @ApiProperty({
    description: "The password of user",
  })
  password: string;
}

export class LoginOtpRequestDto {
  @IsPhoneNumber()
  @ApiProperty({
    description: "The phone of user",
  })
  phone: string;
}

export class LoginOtpResponseDto {
  @IsString()
  @ApiProperty({
    description: "The phone of user",
  })
  status: string;

  @IsString()
  @ApiProperty({
    description: "The phone of user",
  })
  message: string;
}

export class LoginRequestDto {
  @IsPhoneNumber()
  @ApiProperty({
    description: "The phone of user",
  })
  phone: string;

  @IsString()
  @ApiProperty({
    description: "The otp",
  })
  otp: string;
}

export class LoginTokens {
  @IsJWT()
  @ApiProperty({
    description: "The access token",
  })
  accessToken: string;

  @IsJWT()
  @ApiProperty({
    description: "The refresh token",
  })
  refreshToken: string;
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
  @ApiProperty({
    description: "The user",
  })
  user: any;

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

export class OtpRequestDto {
  @IsPhoneNumber()
  @ApiProperty({
    description: "The phone of user",
  })
  phone: string;

  @IsString()
  @ApiProperty({
    description: "login | signup",
  })
  mode: string;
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
