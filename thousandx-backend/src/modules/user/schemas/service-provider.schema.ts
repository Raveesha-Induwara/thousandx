import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { MaxLength } from "class-validator";
import { HydratedDocument } from "mongoose";

export type ServiceProviderDocument = HydratedDocument<ServiceProvider>;

@Schema({ collection: "service_provider" })
export class ServiceProvider {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  @MaxLength(12)
  mobileNo: string;

  @Prop({ required: true })
  @MaxLength(4)
  verificationCode: string;

  @Prop({ required: true })
  district: string;

  @Prop({ required: true })
  homeTown: string;

  @Prop({ required: true })
  serviceCategory: string;

  @Prop({ required: true })
  subServiceCategory: string;

  @Prop({ required: false })
  hourlyRate: number;

  @Prop({ required: false })
  description: string;

  @Prop({ required: false, default: 0 })
  noOfReviews: number;

  @Prop({ required: false, default: 0 })
  rating: number;

  @Prop({ required: false })
  @MaxLength(12)
  NIC: string;

  @Prop({ required: false })
  profilePic: string;

  @Prop({ required: false })
  email: string;

  @Prop({ required: false })
  address: string;

  @Prop({ required: false })
  dob: Date;
}

export const ServiceProviderSchema =
  SchemaFactory.createForClass(ServiceProvider);
