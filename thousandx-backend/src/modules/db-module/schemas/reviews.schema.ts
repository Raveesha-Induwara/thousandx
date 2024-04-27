import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type ReviewDocument = HydratedDocument<Reviews>;

@Schema({ collection: "review" })
export class Reviews {
  @Prop({ required: true })
  _id: string;

  @Prop({ unique: true, required: true })
  taskerID: string;

  @Prop({ required: false, default: 0 })
  averageRate?: number;

  @Prop({ required: false, default: 0 })
  completeJobCount?: number;

  @Prop({ required: true, default: [] })
  reviews: [
    {
      bookingID: string;
      clientID: string;
      comment: string;
        rate: string;
        date: string;
    },
  ];
}

export const ReviewsSchema = SchemaFactory.createForClass(Reviews);
export const ReviewsModel = { name: Reviews.name, schema: ReviewsSchema };
