import { Body, Controller, Delete, Get, Param, Patch } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { TaskerService } from "./tasker-user.service";
import { UpdateTaskerDto } from "./dto/update-user.dto";
import { Tasker } from "../db-module/schemas/tasker-user.schema";
import { Public } from "../auth/decorators/public.decorator";

@ApiTags("Tasker")
@Controller("tasker")
export class TaskerController {
  constructor(private readonly taskerService: TaskerService) {}

  @Get()
  @ApiOperation({ summary: "Get all tasker profile data" })
  async findAllTasker(): Promise<Tasker[]> {
    return this.taskerService.findAllTasker();
  }

  @Public()
  @Get("/filter/:category/:location")
  @ApiOperation({
    summary: "Get tasker profiles under relevant category and location",
  })
  async findTasker(
    @Param("category") category: string,
    @Param("location") location: string,
  ): Promise<Tasker[]> {
    return this.taskerService.findTasker(category, location);
  }

  @Get("/all_details/:id")
  @ApiOperation({ summary: "Get all details of a tasker" })
  async getDetails(@Param("id") id: string): Promise<object> {
    return this.taskerService.getDetails(id);
  }

  @Get("/personal_details/:id")
  @ApiOperation({ summary: "Get personal details of a tasker" })
  async getPersonalDetails(@Param("id") id: string): Promise<object> {
    return this.taskerService.getPersonalDetails(id);
  }

  @Get("/service_details/:id")
  @ApiOperation({ summary: "Get service details of a tasker" })
  async getServiceDetails(@Param("id") id: string): Promise<object> {
    return this.taskerService.getServiceDetails(id);
  }

  @Get("/tasker-details/:phone")
  @ApiOperation({ summary: "Get profile picture url and name of a tasker" })
  async getProfileURL(@Param("phone") phone: string): Promise<object> {
    return this.taskerService.getProfileURL(phone);
  }

  // @Post()
  // @ApiOperation({ summary: "Create a new tasker" })
  // @ApiCreatedResponse({ description: "Created user object as response" })
  // @ApiBadRequestResponse({ description: "User cannot register. Try again!" })
  // async createUser(@Body() createTaskerDto: CreateTaskerDto) {
  //   return this.taskerService.createUser(createTaskerDto);
  // }

  @Patch(":id")
  @ApiOperation({ summary: "Update tasker details" })
  async updatedTasker(
    @Param("id") id: string,
    @Body() updateTaskerDto: UpdateTaskerDto,
  ) {
    return this.taskerService.updatedTasker(id, updateTaskerDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete a tasker profile" })
  async deleteUser(@Param("id") id: string) {
    return this.taskerService.deleteTasker(id);
  }
}
