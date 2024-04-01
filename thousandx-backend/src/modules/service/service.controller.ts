import { Body, Controller, Get, Post } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { ServiceService } from "./service.service";
import { Service } from "../db-module/schemas/service.schema";
import { CreateServiceDto } from "./dto/create-service.dto";

@ApiTags("Service")
@Controller("service")
export class ServiceController {
  constructor(private readonly serviceService: ServiceService) {}

  @Get()
  @ApiOperation({ summary: "Get all services" })
  async findAllService(): Promise<Service[]> {
    return this.serviceService.findAllService();
  }

  @Post()
  @ApiOperation({ summary: "Create new service" })
  async createService(
    @Body() createServiceDto: CreateServiceDto,
  ): Promise<Service> {
    return this.serviceService.createService(createServiceDto);
  }
}
