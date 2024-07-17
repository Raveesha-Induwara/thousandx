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

  @Get("/total-taskers")
  @ApiOperation({ summary: "Total tasker users" })
  async findTotalTasker(): Promise<number> {
    return this.taskerService.findTotalTasker();
  }

  @Get()
  @ApiOperation({ summary: "Get all tasker profile data" })
  async findAllTasker(): Promise<Tasker[]> {
    return this.taskerService.findAllTasker();
  }

  @Get("/details")
  @ApiOperation({ summary: "Get tasker details for admin panel" })
  async getTaskerDetails(): Promise<any> {
    return this.taskerService.getTaskerDetails();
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

  @Public()
  @Get("/search-by-name/:name")
  @ApiOperation({
    summary: "Search tasker profiles using name",
  })
  async SearchTasker(@Param("name") name: string): Promise<Tasker[]> {
    return this.taskerService.SearchTasker(name);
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

  @Get("/business_details/:id")
  @ApiOperation({ summary: "Get business details of a business" })
  async getBusinessDetails(@Param("id") id: string): Promise<object> {
    return this.taskerService.getBusinessDetails(id);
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

  @Patch(":id")
  @ApiOperation({ summary: "Update tasker details" })
  async updatedTasker(
    @Param("id") id: string,
    @Body() updateTaskerDto: UpdateTaskerDto,
  ) {
    return this.taskerService.updatedTasker(id, updateTaskerDto);
  }

  @Patch("job-count/:id")
  @ApiOperation({ summary: "Update tasker job count" })
  async updatedJobCount(@Param("id") id: string) {
    return this.taskerService.updatedJobCount(id);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete a tasker profile" })
  async deleteUser(@Param("id") id: string) {
    return this.taskerService.deleteTasker(id);
  }
}
