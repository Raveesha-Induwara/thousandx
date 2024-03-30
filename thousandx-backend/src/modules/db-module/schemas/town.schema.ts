import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type TownDocument = HydratedDocument<Town>;

@Schema({ collection: "town" })
export class Town {
  @Prop({ required: true })
  _id: string;

  @Prop({ required: true })
  townName: string;

  @Prop({ required: true })
  districtName: string;
}

export const TownSchema = SchemaFactory.createForClass(Town);

export const TownModel = {
  name: Town.name,
  schema: TownSchema,
};
