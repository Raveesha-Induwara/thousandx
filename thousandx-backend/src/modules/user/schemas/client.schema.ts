import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { MaxLength } from "class-validator";
import { HydratedDocument } from "mongoose";

export type ClientDocument = HydratedDocument<Client>;

@Schema({ collection: "clients" })
export class Client {
  @Prop({ required: true })
  name: string;

  @Prop({ unique: true, required: true })
  @MaxLength(12)
  mobileNo: string;

  @Prop({ required: true })
  @MaxLength(4)
  verificationCode: string;

  @Prop({ required: false })
  district?: string;

  @Prop({ required: false })
  homeTown?: string;

  @Prop({ required: false })
  profilePic?: string;

  @Prop({ required: false })
  email?: string;

  @Prop({ unique:true, required: false })
  address?: string;

  @Prop({ required: false })
  dob?: Date;
}

export const ClientSchema = SchemaFactory.createForClass(Client);
