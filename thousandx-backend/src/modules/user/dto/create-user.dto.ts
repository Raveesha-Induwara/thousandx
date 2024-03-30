import { ApiProperty } from "@nestjs/swagger";
import {
  IsEmail,
  IsMobilePhone,
  IsNotEmpty,
  IsNumber,
  IsString,
  Length,
} from "class-validator";
import { Double } from "mongodb";

export class CreateClientDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @Length(10, 12)
  @IsMobilePhone()
  phone: string;
}

export class CreateServiceProviderDto {
  @ApiProperty()
  @IsString()
  firstName: string;

  @ApiProperty()
  @IsString()
  lastName: string;

  @ApiProperty()
  @Length(10, 12)
  @IsMobilePhone()
  phone: string;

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

  @ApiProperty()
  @IsNumber()
  rating: Double;

  @ApiProperty()
  @IsNumber()
  noOfReviews: number;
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
