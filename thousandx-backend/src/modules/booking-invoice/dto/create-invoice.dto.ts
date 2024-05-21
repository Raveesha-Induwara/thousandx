import { ApiProperty } from "@nestjs/swagger";
import {IsArray, IsNumber, IsString} from "class-validator";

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

    @ApiProperty()
    @IsArray()
    items:[{
        itemName:string,
        Quantity:string,
        unitPrice:string,
    }]

}