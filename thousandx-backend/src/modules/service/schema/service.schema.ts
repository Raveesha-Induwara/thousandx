import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";

export type ServiceDocument = HydratedDocument<Service>;

@Schema({ collection: "service" })
export class Service {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: "service_provider" })
  serviceProviderID: service_provider;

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
