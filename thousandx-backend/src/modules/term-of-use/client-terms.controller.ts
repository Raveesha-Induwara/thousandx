import { Controller, Get } from "@nestjs/common";
import { ClientTermsService } from "./client-terms.service";
import { ApiTags } from "@nestjs/swagger";
import { InjectModel } from "@nestjs/mongoose";
import {
  ClientTerms,
  ClientTermsDocument,
} from "../db-module/schemas/client-terms.schema";	
import { Model } from "mongoose";

@ApiTags("Terms") // Add a tag for Swagger documentation
@Controller("terms") // Define the base route for this controller
export class ClientTermsController {
  constructor(
    private readonly clientTermsService: ClientTermsService,
    @InjectModel(ClientTerms.name)
    private ClientTermsModel: Model<ClientTermsDocument>,
  ) {} // Inject the ClientTermsService into the controller

  @Get() // Define a GET endpoint
  async getAllTerms(): Promise<ClientTermsDocument[]> {
    // Define a method to get all terms
    return this.clientTermsService.getAllTerms(); // Call the service method to get all Terms
  }
}
