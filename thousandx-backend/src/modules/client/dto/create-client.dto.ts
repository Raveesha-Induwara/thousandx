import { Optional } from "@nestjs/common";
import { ApiProperty } from "@nestjs/swagger";
import { IsMobilePhone, IsString, Length } from "class-validator";
import { MobilePhoneLocale } from "validator";

export class CreateClientDto {

    @ApiProperty()
    @IsString()
    name: string;

    @ApiProperty()
    @Length(10)
    @IsMobilePhone()
    mobileNo: MobilePhoneLocale;

    @Optional()
    @IsString()
    district: string = '';

    @Optional()
    @IsString()
    homeTown: string = '';

    @Optional()
    @IsString()
    address: string = '';

    @Optional()
    @IsString()
    verificationCode: string = '';
}