import { Controller, Get } from "@nestjs/common";
import { TaskerContactsService } from "./tasker-contacts.service";
import { ApiTags } from "@nestjs/swagger";
import { InjectModel } from "@nestjs/mongoose";
import {
    TaskerContacts,
    TaskerContactsDocument,
} from "../db-module/schemas/tasker-contacts.schema";	
import { Model } from "mongoose";

@ApiTags("Contact Us") // Add a tag for Swagger documentation
@Controller("contact") // Define the base route for this controller
export class TaskerContactsController {
  constructor(
    private readonly taskerContactsService: TaskerContactsService,
    @InjectModel(TaskerContacts.name)
    private TaskerContactsModel: Model<TaskerContactsDocument>,
  ) {} // Inject the ClientTermsService into the controller

  @Get() // Define a GET endpoint
  async getAllContacts(): Promise<TaskerContactsDocument[]> {
    // Define a method to get all terms
    return this.taskerContactsService.getAllContacts(); // Call the service method to get all Terms
  }
}