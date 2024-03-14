import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type DistrictDocument = HydratedDocument<District>;

@Schema({ collection: "district" })
export class District {
  @Prop({ unique: true, required: true })
  districtID: string;

  @Prop({ required: true })
  districtName: string;
}

export const DistrictSchema = SchemaFactory.createForClass(District);
