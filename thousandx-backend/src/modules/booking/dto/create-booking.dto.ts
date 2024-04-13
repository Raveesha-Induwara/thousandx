import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";

export class CreateBookingDto {
    @IsOptional()
    status='ongoing';

    @ApiProperty()
    @IsString()
    clientName:string;

    @ApiProperty()
    @IsString()
    taskerName:string;

    @ApiProperty()
    @IsString()
    serviceMainCategory:string;

    @ApiProperty()
    @IsString()
    serviceSubCategory:string;

    @ApiProperty()
    @IsString()
    jobDescription:string;

    @ApiProperty()
    @IsString()
    scheduledDate:string;

    @ApiProperty()
    @IsString()
    timeSlot:string;

    @ApiProperty()
    @IsString()
    clientAddress:string;

    // @ApiProperty()
    // @IsOptional()
    // @IsString()
    // invoiceId?:string;
}