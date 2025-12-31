import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AdminPasswordDocument = HydratedDocument<AdminPassword>;

@Schema({collection: 'adminpassword'})
export class AdminPassword {
  @Prop({ required: true })
  _id: string;

  @Prop({ required: true })
  userId: string;

  @Prop({ required: true })
  password: string;

  @Prop({ required: true })
  createdTime: number;
}

export const AdminPasswordSchema = SchemaFactory.createForClass(AdminPassword);

export const AdminPasswordModel = { name: AdminPassword.name, schema: AdminPasswordSchema };
