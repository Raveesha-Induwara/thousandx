import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";

export type PaymentsDocument = HydratedDocument<Payments>;

@Schema({ collection: "payments" })
export class Payments {
  @Prop({ required: true })
  _id: string;

  @Prop({ required: false })
  clientID: string;

  @Prop({ required: false })
  taskerID: string;

  @Prop({ required: false })
  amount: number;

  @Prop({ required: false })
  date: string;

  @Prop({ required: false })
  time: string;
}

export const PaymentsSchema = SchemaFactory.createForClass(Payments);
export const PaymentsModel = { name: Payments.name, schema: PaymentsSchema };