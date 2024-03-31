import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiOperation,
  ApiTags,
} from "@nestjs/swagger";
import { ServiceProviderService } from "./tasker-user.service";
import { CreateServiceProviderDto } from "./dto/create-user.dto";
import { UpdateServiceProviderDto } from "./dto/update-user.dto";
import { TaskerUser } from "../db-module/schemas/tasker-user.schema";
import { Public } from "../auth/decorators/public.decorator";

@ApiTags("Service Provider")
@Controller("service_provider")
export class ServiceProviderController {
  constructor(private readonly usersService: ServiceProviderService) {}

  @Get()
  @ApiOperation({ summary: "Get all service providers" })
  async findUsers(): Promise<TaskerUser[]> {
    return this.usersService.findUsers();
  }

  @Public()
  @Get("/:category")
  @ApiOperation({
    summary: "Get service provider profiles under relevant category",
  })
  async findUserId(@Param("category") category: string): Promise<TaskerUser[]> {
    return this.usersService.findUserId(category);
  }

  // @Get(":mobileNo")
  // @ApiOperation({ summary: "Get OTP code for relevant mobile number" })
  // async findOTPCode(@Param("mobileNo") mobileNo: string): Promise<string> {
  //   return this.usersService.findOTPCode(mobileNo);
  // }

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
