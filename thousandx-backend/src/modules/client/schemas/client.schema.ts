import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Length } from 'class-validator';
import { HydratedDocument } from 'mongoose';

export type ClientDocument = HydratedDocument<Client>;

@Schema()
export class Client{
  
  @Prop()
  name: string;

  @Prop()
  @Length(10,10)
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
