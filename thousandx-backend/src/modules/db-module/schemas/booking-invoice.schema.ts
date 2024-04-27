import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type BookingInvoiceDocument = HydratedDocument<BookingInvoice>;

@Schema({ collection: "bookingInvoice", timestamps: true })
export class BookingInvoice {

  @Prop({ required: true })
  _id: string;
 
  @Prop({ required: true })
  invoiceID: string;

  @Prop({ required: true })
  bookingID: string;

  @Prop({ required: true })
  customerID: string;

  @Prop({ required: true })
  taskerID: string;

  // @Prop({required:true,default:Date.now})
  // createdDate:Date;

  @Prop({ required: true })
  totalPrice: string;

  @Prop({ required: true, default: [] })
  items: [
    {
      itemName: string;
      Quantity: string;
      unitPrice: string;
      totalPrice: string;
    },
  ];
}

export const BookingInvoiceSchema =
  SchemaFactory.createForClass(BookingInvoice);

export const BookingInvoiceModel = {
  name: BookingInvoice.name,
  schema: BookingInvoiceSchema,
};
