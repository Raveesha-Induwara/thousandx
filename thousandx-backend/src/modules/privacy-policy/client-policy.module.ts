// client-questions.module.ts
import { Module } from "@nestjs/common";
import { ClientPolicyController } from "./client-policy.controller";
import { ClientPolicyService } from "./client-policy.service";
import { DbModule } from "../db-module/db.module";

@Module({
  imports: [DbModule], // Import the DbModule to provide database connectivity
  controllers: [ClientPolicyController], // Register the ClientPolicyController
  providers: [ClientPolicyService], // Register the ClientPolicyService
})
export class ClientPolicyModule {} // Define the ClientPolicyModule and export it
