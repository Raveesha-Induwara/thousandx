import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type DistrictDocument = HydratedDocument<District>;

@Schema({ collection: "district" })
export class District {
  @Prop({ required: true })
  _id: string;

  @Prop({ required: true })
  districtName: string;
}

export const DistrictSchema = SchemaFactory.createForClass(District);

export const DistrictModel = {
  name: District.name,
  schema: DistrictSchema,
};
