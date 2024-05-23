
import {IsArray, IsOptional, IsString} from "class-validator";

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

    @IsString()
    @IsOptional()
    totalPrice:string;

    @IsOptional()
    @IsArray()
    items:[{
        itemName:string,
        Quantity:string,
        unitPrice:string,
        totalPrice:string
    }]

}