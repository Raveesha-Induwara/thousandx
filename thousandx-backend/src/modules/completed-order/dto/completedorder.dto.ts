import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsNumber, IsOptional, IsDate } from "class-validator";

export class CompletedOrderDto {

    @ApiProperty()
    @IsNumber()
    _id:number;

    @ApiProperty()
    @IsString()
    businessName:string;

    @ApiProperty()
    @IsString()
    date:string;

    @ApiProperty()
    @IsString()
    time:string;

    @ApiProperty()
    @IsString()
    serviceType:string;

    @ApiProperty()
    @IsString()
    myLocation:string;

    @ApiProperty()
    @IsString()
    taskerLocation:string;

}