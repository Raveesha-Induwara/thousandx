import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, HydratedDocument } from "mongoose";

export type ServiceCategoryDocument = HydratedDocument<ServiceCategory>;
export type SubCategoryDocument = HydratedDocument<SubCategory>;

// Nested Schema
@Schema()
export class SubCategory extends Document {
  @Prop({ required: true })
  sub_category_id: number;

  @Prop({ required: true })
  name: string;
}

// Parent Schema
@Schema({ collection: "service_category" })
export class ServiceCategory extends Document {
  @Prop({ unique: true, required: true })
  category_id: number;

  @Prop({ required: true })
  category: string;

  @Prop({ required: true, default: "" })
  iconName: string;

  @Prop({ required: true, default: [] })
  sub_category: Array<SubCategoryDocument>;
}

export const ServiceCategorySchema =
  SchemaFactory.createForClass(ServiceCategory);
