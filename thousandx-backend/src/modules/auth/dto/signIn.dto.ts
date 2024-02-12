import { ApiProperty } from "@nestjs/swagger";
import { IsMobilePhone, IsNotEmpty, Length } from "class-validator";
import { MobilePhoneLocale } from "validator";

export class SignInDto {
    @ApiProperty()
    @IsNotEmpty()
    @Length(10, 10)
    @IsMobilePhone()
    mobileNo: MobilePhoneLocale;
}