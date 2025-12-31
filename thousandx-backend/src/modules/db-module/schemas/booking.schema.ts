import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";

export type BookingDocument = HydratedDocument<Booking>;

@Schema({ collection: "booking",timestamps: true})
export class Booking {
  
  @Prop({ required: true })
  _id: string;

  @Prop({ required: true })
  bookingID: string;

  @Prop({ required: false, type: mongoose.Schema.Types.String, ref: "Invoice" })
  invoiceID?: string;

  @Prop({ required: false, type: mongoose.Schema.Types.String, ref: "Quotation" })
  quotation_id?: string;

  @Prop({ required: true, type: mongoose.Schema.Types.String, ref: "Client" })
  clientID: string;

  @Prop({
    required: true,
    type: mongoose.Schema.Types.String,
    ref: "Tasker",
  })
  taskerID: string;

  @Prop({ required: true })
  jobDescription: string;

  @Prop({ required: true })
  scheduledDate: string;

  @Prop({ required: false })
  timeSlot: string;

  @Prop({ required: false })
  clientAddress?: string;

  @Prop({ required: true })
  status: string;

  @Prop({ required: true })
  paymentMethod: string;

  @Prop({ required: true, default: false })
  isAccepted: boolean;

  @Prop({ required: false })
  acceptedDate?: string;
}

export const BookingSchema = SchemaFactory.createForClass(Booking);

export const BookingModel = {
  name: Booking.name,
  schema: BookingSchema,
};