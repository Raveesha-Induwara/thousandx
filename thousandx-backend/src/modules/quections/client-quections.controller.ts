import { Controller, Get } from "@nestjs/common";
import { ClientQuestionService } from "./client-quections.service"
import { ClientQuestion } from "./client-quections.module" // Assuming you have a schema defined
import { ApiTags } from "@nestjs/swagger";

@ApiTags("quection") // Add a tag for Swagger documentation
@Controller("questions") // Define the base route for this controller
export class ClientQuestionController {
  constructor(private readonly clientQuestionService: ClientQuestionService) {} // Inject the ClientQuestionService into the controller

  @Get() // Define a GET endpoint
  async getAllQuestions(): Promise<ClientQuestion[]> {
    // Define a method to get all questions
    return this.clientQuestionService.getAllQuestions(); // Call the service method to get all questions
  }
}
