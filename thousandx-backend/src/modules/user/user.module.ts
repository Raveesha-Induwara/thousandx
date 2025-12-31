import { Module } from "@nestjs/common";
import { ClientController } from "./client-user.controller";
import { ClientService } from "./client-user.service";
import { TaskerController } from "./tasker-user.controller";
import { TaskerService } from "./tasker-user.service";
import { DbModule } from "../db-module/db.module";
import { AdminController } from "./admin-user.controller";
import { AdminService } from "./admin-user.service";

@Module({
  imports: [DbModule],
  controllers: [AdminController, ClientController, TaskerController],
  providers: [AdminService, ClientService, TaskerService],
  exports: [AdminService, ClientService, TaskerService],
})
export class UserModule {}
