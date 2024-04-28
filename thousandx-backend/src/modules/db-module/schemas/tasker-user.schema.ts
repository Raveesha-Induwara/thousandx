import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { MaxLength } from "class-validator";
import { HydratedDocument } from "mongoose";

export type TaskerDocument = HydratedDocument<Tasker>;

@Schema({ collection: "tasker" })
export class Tasker {
  @Prop({ required: true })
  _id: string;

  @Prop({ required: true })
  phone: string;

  @Prop({ required: false, default: "Active" })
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
  hourlyRate?: number;

  @Prop({ required: false })
  description?: string;

  @Prop({ required: true, default: 0 })
  noOfReviews: number;

  @Prop({ required: true, default: 0 })
  averageRate: number;

  @Prop({ required: false, default: 0 })
  completeJobs?: number;

  @Prop({ required: false })
  @MaxLength(12)
  NIC?: string;

  @Prop({ required: false })
  profilePic?: string;

  @Prop({ required: false })
  email?: string;

  @Prop({ required: false })
  address?: string;

  @Prop({ required: false })
  dob?: Date;
}

export const TaskerSchema = SchemaFactory.createForClass(Tasker);

export const TaskerModel = {
  name: Tasker.name,
  schema: TaskerSchema,
};