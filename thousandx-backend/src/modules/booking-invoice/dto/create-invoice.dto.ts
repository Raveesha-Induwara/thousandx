import { ApiProperty } from "@nestjs/swagger";
import {IsArray, IsNumber, IsOptional, IsString} from "class-validator";

export class CreateInvoiceDto{

    @IsString()
    @ApiProperty()
    bookingID:string;

    @IsString()
    @ApiProperty()
    customerID:string;

    @IsString()
    @ApiProperty()
    taskerID:string;

    @IsNumber()
    @ApiProperty()
    subTotalPrice:number;
    
    @IsNumber()
    @ApiProperty()
    @IsOptional()
    serviceFee:number;

    @IsNumber()
    @ApiProperty()
    @IsOptional()
    promoDiscount:number;

    @ApiProperty()
    @IsArray()
    items:[{
        itemName:string,
        quantity:string,
        unitPrice:string,
    }]

    
    @IsNumber()
    @ApiProperty()
    @IsOptional()
    totalPrice:number;

}