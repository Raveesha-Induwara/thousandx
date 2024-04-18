import { Prop, raw, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { MultilingualType } from './common';
import * as mongoose from 'mongoose';

export type MasterDataDocument = HydratedDocument<MasterData>;

@Schema({collection: 'masterdata'})
export class MasterData {
  @Prop({ required: true })
  _id: string;

  @Prop({ required: true })
  type: string;

  @Prop(raw(MultilingualType))
  name: Record<string, string>;

  @Prop({ required: true })
  status: string;

  @Prop({ required: false, type: mongoose.Schema.Types.Map })
  data: Record<string, any>;
}

export const MasterDataSchema = SchemaFactory.createForClass(MasterData);

export const MasterDataModel = {
  name: MasterData.name,
  schema: MasterDataSchema,
};
