import { ApiProperty } from "@nestjs/swagger";
import {IsArray, IsString} from "class-validator";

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

    @IsString()
    @ApiProperty()
    totalPrice:string;

    @ApiProperty()
    @IsArray()
    items:[{
        itemName:string,
        Quantity:string,
        unitPrice:string,
        totalPrice:string
    }]

}