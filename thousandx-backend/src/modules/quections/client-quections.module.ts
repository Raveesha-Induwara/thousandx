// client-questions.module.ts
import { Module } from "@nestjs/common";
import { ClientQuestionController } from "./client-quections.controller"
import { ClientQuestionService } from "./client-quections.service"
import { ClientQuestion } from "../db-module/schemas/client-quection.schema"
import { DbModule } from "../db-module/db.module";

@Module({
  imports: [DbModule], // Import the DbModule to provide database connectivity
  controllers: [ClientQuestionController], // Register the ClientQuestionController
  providers: [ClientQuestionService], // Register the ClientQuestionService
})
export class ClientQuestionsModule {}// Define the ClientQuestionsModule and export it
export { ClientQuestion };// Export the ClientQuestion schema for external use

