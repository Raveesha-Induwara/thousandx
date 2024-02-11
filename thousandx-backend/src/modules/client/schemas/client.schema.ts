import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<Client>;

@Schema()
export class Client{
  
  @Prop()
  name: string;

  @Prop()
  mobileNo: string;

  @Prop()
  district: string;

  @Prop()
  homeTown: string;

  @Prop()
  address: string;

  @Prop()
  verificationCode: string;
}

export const ClientSchema = SchemaFactory.createForClass(Client);
