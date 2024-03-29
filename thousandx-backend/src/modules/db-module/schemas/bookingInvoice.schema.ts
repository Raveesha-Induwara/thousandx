import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, HydratedDocument } from "mongoose";

export type BookingInvoiceDocument = HydratedDocument<BookingInvoice>;


@Schema({collection:'bookingInvoice',timestamps:true})
export class BookingInvoice extends Document{

    @Prop({required:true,unique:true})
    invoiceId:string;

    @Prop({required:true})
    bookingID:string;

    @Prop({required:true})
    customerID:string;

    @Prop({required:true})
    taskerID:string;

    // @Prop({required:true,default:Date.now})
    // createdDate:Date;

    @Prop({required:true})
    totalPrice:number;
    
    @Prop({required:true,default:[]})
    items:[        
       { 
        itemName:string,
        Quantity:number,
        unitPrice:number,
        totalPrice:number
    }];
}

export const BookingInvoiceSchema = SchemaFactory.createForClass(BookingInvoice);