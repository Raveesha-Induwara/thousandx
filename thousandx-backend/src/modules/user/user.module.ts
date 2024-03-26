import { Module } from "@nestjs/common";
import { ClientController } from "./client-user.controller";
import { ClientService } from "./client-user.service";
import { ServiceProviderController } from "./tasker-user.controller";
import { ServiceProviderService } from "./tasker-user.service";
import { DbModule } from "../db-module/db.module";

@Module({
  imports: [DbModule],
  controllers: [ClientController, ServiceProviderController],
  providers: [ClientService, ServiceProviderService],
  exports: [ClientService, ServiceProviderService],
})
export class UserModule {}
