import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Length } from "class-validator";
import { Admin } from "mongodb";
import { HydratedDocument } from "mongoose";

export type AdminDocument = HydratedDocument<Admin>;

@Schema()
export class Client {
  @Prop({ unique: true, required: true })
  adminID: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  @Length(8, 15)
  password: string;

  @Prop({ required: true })
  role: string;
}

export const AdminSchema = SchemaFactory.createForClass(Admin);
