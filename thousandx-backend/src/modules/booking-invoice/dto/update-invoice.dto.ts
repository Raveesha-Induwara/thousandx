
import { ApiProperty } from "@nestjs/swagger";
import {IsArray, IsNumber, IsOptional} from "class-validator";

export class UpdateInvoiceDto{
    toJSON(): import("../../db-module/schemas/booking-invoice.schema").BookingInvoice | PromiseLike<import("../../db-module/schemas/booking-invoice.schema").BookingInvoice> {
        throw new Error('Method not implemented.');
    }

    // @IsString()
    // @ApiProperty()
    // @IsOptional()
    // bookingID:string;

    // @IsString()
    // @ApiProperty()
    // @IsOptional()
    // customerID:string;

    // @IsString()
    // @ApiProperty()
    // @IsOptional()
    // taskerID:string;

    @IsNumber()
    @ApiProperty()
    @IsOptional()
    subTotalPrice:number;

    @IsNumber()
    @ApiProperty()
    @IsOptional()
    serviceFee:number;

    
    @IsNumber()
    @ApiProperty()
    @IsOptional()
    promoDiscount:number;

    @IsOptional()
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