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
    location:string;

    @ApiProperty()
    @IsString()
    @IsOptional()
    serviceSubCategory:string;

    @ApiProperty()
    @IsString()
    @IsOptional()
    jobDescription:string;

    @ApiProperty()
    @IsString()
    price:string;

    @ApiProperty()
    @IsString()
    phoneNumber:string;

    @ApiProperty()
    @IsNumber()
    rating:number;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    completedJobCount:number;

    @ApiProperty()
    @IsNumber()
    reviewCount:number;
}