import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, HydratedDocument } from "mongoose";

export type BookingInvoiceDocument = HydratedDocument<BookingInvoice>;
// export type BookingInvoiceItemDocument = HydratedDocument<BookingInvoiceItem>;

//nested schema
@Schema()
export class BookingInvoiceItem extends Document{

    @Prop({required:true})
    itemName:string;

    @Prop({required:true,default:1})
    Quantity:number;

    @Prop({required:true})
    unitPrice:number;

    @Prop({required:true,default:0})
    totalPrice:number;
}


//parent schema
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
export const BookingInvoiceItemSchema = SchemaFactory.createForClass(BookingInvoiceItem);