import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";

export type ServiceDocument = HydratedDocument<Service>;

@Schema({ collection: "service" })
export class Service {
  @Prop({ required: true })
  _id: string;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: "tasker" })
  taskerID: tasker;

  @Prop({ required: true })
  category: string;

  @Prop({ required: true })
  subServiceCategory: string;

  @Prop({ required: false })
  description: string;

  @Prop()
  noOfReviews: string;

  @Prop({ required: true })
  rating: string;
}

export const ServiceSchema = SchemaFactory.createForClass(Service);

export const ServiceModel = {
  name: Service.name,
  schema: ServiceSchema,
};
