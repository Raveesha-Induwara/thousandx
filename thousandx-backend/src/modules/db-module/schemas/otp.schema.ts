import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type OtpDocument = HydratedDocument<Otp>;

@Schema({ collection: "otp" })
export class Otp {
  @Prop({ required: true })
  _id: string;

  @Prop({ required: true })
  phone: string;

  @Prop({ required: true })
  otp: string;

  @Prop({ required: true })
  userType: string;

  @Prop({ required: true })
  otpType: string;

  @Prop({ required: true })
  created: number;
}

export const OtpSchema = SchemaFactory.createForClass(Otp);

export const OtpModel = { name: Otp.name, schema: OtpSchema };
