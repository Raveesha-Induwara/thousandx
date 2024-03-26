import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Service, ServiceDocument } from "../db-module/schemas/service.schema";
import { Model } from "mongoose";
import { CreateServiceDto } from "./dto/create-service.dto";

@Injectable()
export class ServiceService {
  constructor(
    @InjectModel(Service.name)
    private readonly serviceModel: Model<ServiceDocument>,
  ) {}

  async findAllService(): Promise<Service[]> {
    return this.serviceModel.find().exec();
  }

  async createService(createServiceDto: CreateServiceDto): Promise<Service> {
    const service = await this.serviceModel.create(createServiceDto);
    return service.save();
  }
}
