import { Optional } from "@nestjs/common";
import { ApiProperty } from "@nestjs/swagger";
import { IsMobilePhone, IsString } from "class-validator";

export class CreateClientDto {

    @ApiProperty()
    @IsString()
    name: string;

    @ApiProperty()
    @IsMobilePhone()
    mobileNo: string;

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