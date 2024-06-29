import { Controller, Get } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { AdminService } from "./admin-user.service";

@ApiTags("Admin")
@Controller("admin")
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get("/admin-users")
  @ApiOperation({ summary: "Get all admin user data" })
  async getAdminUserDetails(): Promise<any> {
    return this.adminService.getAdminUserDetails();
  }
}
