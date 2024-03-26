import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Length } from "class-validator";
import { HydratedDocument } from "mongoose";

export type AdminDocument = HydratedDocument<AdminUser>;

@Schema({ collection: "adminuser" })
export class AdminUser {
  @Prop({ required: true })
  _id: string;
  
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

export const AdminUserSchema = SchemaFactory.createForClass(AdminUser);

export const AdminUserModel = {
  name: AdminUser.name,
  schema: AdminUserSchema,
};
