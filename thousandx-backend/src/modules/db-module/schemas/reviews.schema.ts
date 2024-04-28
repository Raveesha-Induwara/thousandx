import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";

export type ReviewsDocument = HydratedDocument<Reviews>;

// Parent Schema
@Schema({ collection: "review" })
export class Reviews {
  @Prop({ unique:true, required: true })
  _id: string;

  @Prop({ required: true, type: mongoose.Schema.Types.String, ref: "Tasker" })
  taskerID: string;

  @Prop({ required: true, type: mongoose.Schema.Types.String, ref: "Booking" })
  bookingID: string;

  @Prop({ required: true, type: mongoose.Schema.Types.String, ref: "Client" })
  clientID: string;

  @Prop({ required: true })
  comment: string;

  @Prop({ required: true })
  rate: number;

  @Prop({ required: true })
  date: string;
}

export const ReviewsSchema = SchemaFactory.createForClass(Reviews);
export const ReviewsModel = { name: Reviews.name, schema: ReviewsSchema };
