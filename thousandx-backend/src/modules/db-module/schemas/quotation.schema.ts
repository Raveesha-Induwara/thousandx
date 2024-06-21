import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type QuotationDocument = HydratedDocument<Quotation>;

@Schema({ collection: "quotation", timestamps: true })
export class Quotation {

  @Prop({ required: true })
  _id: string;

  @Prop({ required: true })
  quotationID: string;

  @Prop({ required: true })
  booking_id: string;

  @Prop({ required: true })
  status: string;

  @Prop({ required: true, default: [] })
  items: [
    {
      itemName: string;
      quantity: number;
      unitPrice: number;
    },
  ];

  @Prop({ required: true, default: 0 })
  SubTotalPrice: number;

  @Prop({ required: true, default: 0 })
  ServiceFee: number;

  @Prop({ required: true, default: 0 })
  promoDiscount: number;

  @Prop({ required: true, default: 0 })
  TotalPrice: number;
}

export const QuotationSchema = SchemaFactory.createForClass(Quotation);

export const QuotationModel = {
  name: Quotation.name,
  schema: QuotationSchema,
};
