import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ConfigurationDocument = HydratedDocument<Configuration>;

@Schema({collection: 'configuration'})
export class Configuration {
  @Prop({ required: true })
  _id: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  value: string;
}

export const ConfigurationSchema = SchemaFactory.createForClass(Configuration);

export const ConfigurationModel = { name: Configuration.name, schema: ConfigurationSchema };
