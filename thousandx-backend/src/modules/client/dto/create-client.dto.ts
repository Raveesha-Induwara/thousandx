import { Optional } from "@nestjs/common";
import { ApiProperty } from "@nestjs/swagger";
import { IsMobilePhone, IsString, Length } from "class-validator";

export class CreateClientDto {

    @ApiProperty()
    @IsString()
    name: string;

    @ApiProperty()
    @Length(10,10)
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

