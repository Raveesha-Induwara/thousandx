import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";

export type PaymentsDocument = HydratedDocument<Payments>;

@Schema({ collection: "payments" })
export class Payments {
  @Prop({ required: true })
  _id: string;

  @Prop({required: true})
  booking_id: string;

  @Prop({ required: true })
  invoice_id: string;

  @Prop({ required: true })
  amount: number;

  @Prop({required:true})
  paymentMethod:string;

  @Prop({ required: true })
  date: string;

  @Prop({ required: true })
  time: string;
}

export const PaymentsSchema = SchemaFactory.createForClass(Payments);
export const PaymentsModel = { name: Payments.name, schema: PaymentsSchema };