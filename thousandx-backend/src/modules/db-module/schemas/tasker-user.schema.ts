import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { MaxLength, MinLength } from "class-validator";
import { HydratedDocument } from "mongoose";

export type TaskerDocument = HydratedDocument<Tasker>;

@Schema({ collection: "tasker" })
export class Tasker {
  @Prop({ required: true })
  _id: string;

  @Prop({ required: true })
  phone: string;

  @Prop({ required: false })
  status: string;

  @Prop({ required: false })
  firstName?: string;

  @Prop({ required: false })
  lastName?: string;

  @Prop({ required: false })
  district?: string;

  @Prop({ required: false })
  homeTown?: string;

  @Prop({ required: false })
  serviceType?: string;

  @Prop({ required: false })
  serviceCategory?: string;

  @Prop({ required: false })
  subServiceCategory?: string;

  @Prop({ required: false })
  serviceCharge?: string;

  @Prop({ required: false })
  description?: string;

  @Prop({ required: false })
  noOfReviews: number;

  @Prop({ required: false })
  averageRate: number;

  @Prop({ required: false })
  completeJobs: number;

  @Prop({ required: false })
  @MaxLength(12)
  @MinLength(10)
  NIC?: string;

  @Prop({ required: false })
  profilePic?: string;

  @Prop({ required: false })
  email?: string;

  @Prop({ required: false })
  address?: string;

  @Prop({ required: false })
  businessRegNo?: string;
}

export const TaskerSchema = SchemaFactory.createForClass(Tasker);

export const TaskerModel = {
  name: Tasker.name,
  schema: TaskerSchema,
};
