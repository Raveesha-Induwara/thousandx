import { Controller, Get } from "@nestjs/common";
import { ClientPolicyService } from "./client-policy.service";
import { ApiTags } from "@nestjs/swagger";
import { InjectModel } from "@nestjs/mongoose";
import { ClientPolicy, ClientPolicyDocument } from "../db-module/schemas/client-policy.schema";
import { Model } from "mongoose";

@ApiTags("Policy") // Add a tag for Swagger documentation
@Controller("policys") // Define the base route for this controller
export class ClientPolicyController {
  constructor(
    private readonly clientPolicyService: ClientPolicyService,
    @InjectModel(ClientPolicy.name)
    private ClientPolicyModel: Model<ClientPolicyDocument>,
  ) {} // Inject the ClientPolicyService into the controller

  @Get() // Define a GET endpoint
  async getAllPolicy(): Promise<ClientPolicyDocument[]> {
    // Define a method to get all Policy
    return this.clientPolicyService.getAllPolicy(); // Call the service method to get all Policy
  }
}
