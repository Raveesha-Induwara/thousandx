import { ApiProperty } from "@nestjs/swagger";
import {
  IsEmail,
  IsMobilePhone,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Length,
} from "class-validator";

export class CreateClientDto {
  @IsNumber()
  @IsOptional()
  clientID: number = 1;

  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @Length(10, 12)
  @IsMobilePhone()
  mobileNo: string;

  @IsString()
  @IsOptional()
  verificationCode: string;
}

export class CreateServiceProviderDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @Length(10, 12)
  @IsMobilePhone()
  mobileNo: string;

  @ApiProperty()
  @IsString()
  district: string;

  @ApiProperty()
  @IsString()
  homeTown: string;

  @ApiProperty()
  @IsString()
  serviceCategory: string;

  @ApiProperty()
  @IsString()
  subServiceCategory: string;

  @IsOptional()
  @IsString()
  verificationCode: string;
}

export class CreateAdminDto {
  @ApiProperty()
  @IsString()
  adminID: string;

  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  @Length(8, 15)
  password: string;

  @ApiProperty()
  @IsString()
  role: string;
}
