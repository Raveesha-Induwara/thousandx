// client-questions.module.ts
import { Module } from "@nestjs/common";
import { ClientTermsController } from "./client-terms.controller";
import { ClientTermsService } from "./client-terms.service";
import { DbModule } from "../db-module/db.module";

@Module({
  imports: [DbModule], // Import the DbModule to provide database connectivity
  controllers: [ClientTermsController], // Register the ClientTermsController
  providers: [ClientTermsService], // Register the ClientTermsService
})
export class ClientTermsModule {} // Define the ClientTermsModule and export it
