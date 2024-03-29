import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString, IsNumber } from "class-validator";

export class ServiceDetailsDto {

    @ApiProperty()
    @IsNumber()
    _id:number;

    @ApiProperty()
    @IsString()
    taskerName:string;

    @ApiProperty()
    @IsString()
    serviceMainCategory:string;

    @ApiProperty()
    @IsString()
    @IsOptional()
    serviceSubCategory:string;

    @ApiProperty()
    @IsString()
    @IsOptional()
    jobDescription:string;

    @ApiProperty()
    @IsNumber()
    rating:number;

    @ApiProperty()
    @IsNumber()
    reviewCount:number;
}