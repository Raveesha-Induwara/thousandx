import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AdminDocument = HydratedDocument<Admin>;

@Schema({collection: 'adminuser'})
export class Admin {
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

export const AdminSchema = SchemaFactory.createForClass(Admin);

export const AdminModel = { name: Admin.name, schema: AdminSchema };
