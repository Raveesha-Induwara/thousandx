import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type BookingInvoiceDocument = HydratedDocument<BookingInvoice>;

@Schema({ collection: "bookingInvoice", timestamps: true })
export class BookingInvoice {
  @Prop({ required: true })
  _id: string;

  @Prop({ required: true, unique: true })
  invoiceID: string;

  @Prop({ required: true })
  booking_id: string;

  @Prop({ required: true })
  client_id: string;

  @Prop({ required: true })
  tasker_id: string;

  @Prop({ required: true, default: [] })
  items: [
    {
      itemName: string;
      quantity: number;
      unitPrice: number;
    },
  ];

  @Prop({ required: true, default: 0 })
  createDate: string;

  @Prop({ required: true, default: 0 })
  SubTotalPrice: number;

  @Prop({ required: true, default: 0 })
  ServiceFee: number;

  @Prop({ required: true, default: 0 })
  promoDiscount: number;

  @Prop({ required: true, default: 0 })
  TotalPrice: number;

  @Prop({ required: false })
  paymentMethod: string;

  @Prop({ required: false })
  isPaid: boolean;
}

export const BookingInvoiceSchema =
  SchemaFactory.createForClass(BookingInvoice);

export const BookingInvoiceModel = {
  name: BookingInvoice.name,
  schema: BookingInvoiceSchema,
};
