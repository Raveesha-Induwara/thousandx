import { ApiProperty } from "@nestjs/swagger";
import {IsArray, IsNumber, IsString} from "class-validator";

export class CreateInvoiceDto{
    @IsString()
    @ApiProperty()
    invoiceId:string;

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
    totalPrice:number;

    @ApiProperty()
    @IsArray()
    items:[{
        itemName:string,
        Quantity:number,
        unitPrice:number,
        totalPrice:number
    }]

    // @IsArray()
    // @ApiProperty({ type: BookingInvoiceItem, isArray: true }) // Specify type for Swagger documentation
    // @ValidateNested({ each: true })
    // @Type(() => BookingInvoiceItem) // Ensure proper validation and transformation
    // items: BookingInvoiceItem[];
}