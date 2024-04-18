import { Module } from "@nestjs/common";
import { ClientController } from "./client-user.controller";
import { ClientService } from "./client-user.service";
import { TaskerController } from "./tasker-user.controller";
import { TaskerService } from "./tasker-user.service";
import { DbModule } from "../db-module/db.module";

@Module({
  imports: [DbModule],
  controllers: [ClientController, TaskerController],
  providers: [ClientService, TaskerService],
  exports: [ClientService, TaskerService],
})
export class UserModule {}
