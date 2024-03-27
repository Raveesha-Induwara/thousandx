import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import {IsArray, IsString, ValidateNested} from "class-validator";
import { BookingInvoiceItem, BookingInvoiceItemDocument} from "src/modules/db-module/schemas/bookingInvoice.schema";


export class CreateInvoiceDto{
    
    @IsString()
    @ApiProperty()
    invoiceId:string;

    @IsString()
    @ApiProperty()
    bookingID:string;
    

    // createdDate:string;

    @IsString()
    @ApiProperty()
    customerID:string;

    @IsString()
    @ApiProperty()
    taskerID:string;

   @ApiProperty()
   @IsArray()
    //@ApiProperty({isArray: true }) // Specify type for Swagger documentation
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