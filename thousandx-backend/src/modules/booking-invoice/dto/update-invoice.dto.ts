
import {IsArray, IsNumber, IsOptional, IsString} from "class-validator";

export class UpdateInvoiceDto{

    @IsString()
    @IsOptional()
    bookingID:string;

    @IsString()
    @IsOptional()
    customerID:string;

    @IsString()
    @IsOptional()
    taskerID:string;

    @IsNumber()
    @IsOptional()
    totalPrice:number;

    @IsOptional()
    @IsArray()
    items:[{
        itemName:string,
        Quantity:string,
        unitPrice:string,
        totalPrice:string
    }]

}