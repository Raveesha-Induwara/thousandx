import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
//import { Date } from "mongoose";
import { HydratedDocument } from "mongoose";

export type ServiceDetailsDocument = HydratedDocument<ServiceDetails>;


@Schema({collection:'serviceDetails', })
export class ServiceDetails{
    @Prop({required:true})
    _id:number;

    @Prop({required:true})
    taskerName:string;

    @Prop({required:true})
    serviceMainCategory:string;

    @Prop({required:true})
    location:string;

    @Prop({required:true})
    serviceSubCategory:string;

    @Prop({required:true})
    jobDescription:string;

    @Prop({required:true})
    price:string;

    @Prop({required:true})
    phoneNumber:string;

    @Prop({required:true})
    rating:number;

    @Prop({required:true})
    completedJobCount:number;

    @Prop({required:false})
    reviewCount:number;


}

export const ServiceDetailsSchema = SchemaFactory.createForClass(ServiceDetails);