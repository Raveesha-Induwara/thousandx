import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AdminUserDocument = HydratedDocument<AdminUser>;

@Schema({collection: 'adminuser'})
export class AdminUser {
  @Prop({ required: true })
  _id: string;

  @Prop({ required: true })
  email: string;

  @Prop({ required: false })
  firstName?: string;

  @Prop({ required: false })
  lastName?: string;

  @Prop()
  status: string;
}

export const AdminUserSchema = SchemaFactory.createForClass(AdminUser);

export const AdminUserModel = { name: AdminUser.name, schema: AdminUserSchema };
