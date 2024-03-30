import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, HydratedDocument } from "mongoose";

export type ServiceCategoryDocument = HydratedDocument<ServiceCategory>;
export type SubCategoryDocument = HydratedDocument<SubCategory>;

// Nested Schema
@Schema()
export class SubCategory extends Document {
  @Prop({ required: true })
  _id: string;

  @Prop({ required: true })
  name: string;
}

// Parent Schema
@Schema({ collection: "service_category" })
export class ServiceCategory extends Document {
  @Prop({ required: true })
  _id: string;

  @Prop({ unique: true, required: true })
  category: string;

  @Prop({ required: true, default: "" })
  iconName: string;

  @Prop({ required: false, default: [] })
  sub_category: Array<SubCategoryDocument>;
}

export const ServiceCategorySchema =
  SchemaFactory.createForClass(ServiceCategory);

export const ServiceCategoryModel = {
  name: ServiceCategory.name,
  schema: ServiceCategorySchema,
};
