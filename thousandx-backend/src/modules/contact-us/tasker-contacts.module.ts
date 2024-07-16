import { Module } from "@nestjs/common";
import { TaskerContactsController } from "./tasker-contacts.controller";
import { TaskerContactsService } from "./tasker-contacts.service";
import { DbModule } from "../db-module/db.module";

@Module({
  imports: [DbModule], // Import the DbModule to provide database connectivity
  controllers: [TaskerContactsController], // Register the ClientTermsController
  providers: [TaskerContactsService], // Register the ClientTermsService
})
export class TaskerContactsModule {} // Define the ClientTermsModule and export it