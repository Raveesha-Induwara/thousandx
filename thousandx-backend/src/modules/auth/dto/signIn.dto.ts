import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, Length } from "class-validator";

export class SignInDto {
    @ApiProperty()
    @IsNotEmpty()
    @Length(10, 10)
    mobileNo: string;
}