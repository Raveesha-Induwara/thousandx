import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiOperation,
  ApiTags,
} from "@nestjs/swagger";
import { ServiceProviderService } from "./service-provider.service";
import { CreateServiceProviderDto } from "./dto/create-user.dto";
import { UpdateServiceProviderDto } from "./dto/update-user.dto";
import { ServiceProvider } from "./schemas/service-provider.schema";

@ApiTags("Service Provider")
@Controller("service_provider")
export class ServiceProviderController {
  constructor(private readonly usersService: ServiceProviderService) {}

  @Get()
  @ApiOperation({ summary: "Get all service providers" })
  async findUsers(): Promise<ServiceProvider[]> {
    return this.usersService.findUsers();
  }

  @Get("/id/:mobileNo")
  @ApiOperation({ summary: "Get service provider id using mobile number" })
  async findUserId(
    @Param("mobileNo") mobileNo: string,
  ): Promise<ServiceProvider[]> {
    return this.usersService.findUserId(mobileNo);
  }

  @Get(":mobileNo")
  @ApiOperation({ summary: "Get OTP code for relevant mobile number" })
  async findOTPCode(@Param("mobileNo") mobileNo: string): Promise<string> {
    return this.usersService.findOTPCode(mobileNo);
  }

  @Post()
  @ApiOperation({ summary: "Create a new service provider" })
  @ApiCreatedResponse({ description: "Created user object as response" })
  @ApiBadRequestResponse({ description: "User cannot register. Try again!" })
  async createUser(@Body() createServiceProviderDto: CreateServiceProviderDto) {
    return this.usersService.createUser(createServiceProviderDto);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update a service provider" })
  async updateUser(
    @Param("id") id: string,
    @Body() updateServiceProviderDto: UpdateServiceProviderDto,
  ) {
    return this.usersService.updateUser(id, updateServiceProviderDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete a service provider" })
  async deleteUser(@Param("id") id: string) {
    return this.usersService.deleteUser(id);
  }
}
