import { Controller, Get } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { AdminService } from "./admin-user.service";

@ApiTags("Admin")
@Controller("admin")
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get("/clients")
  @ApiOperation({ summary: "Get all clients data" })
  async findClients(): Promise<any> {
    return this.adminService.findClients();
  }

  @Get("/taskers")
  @ApiOperation({ summary: "Get all tasker data" })
  async findTaskers(): Promise<any> {
    return this.adminService.findTaskers();
  }

  @Get("/admin-users")
  @ApiOperation({ summary: "Get all tasker data" })
  async findAdminUsers(): Promise<any> {
    return this.adminService.findAdminUsers();
  }
}
