import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import {
    TaskerContactsDocument,
  TaskerContacts,
} from "../db-module/schemas/tasker-contacts.schema"; // Assuming you have a schema defined

@Injectable() // Injectable decorator to mark the class as a service
export class TaskerContactsService {
  constructor(
    @InjectModel(TaskerContacts.name) // Inject the Mongoose model for Contacts
    private taskerContactsModel: Model<TaskerContactsDocument>, // Define a private property to hold the injected model
  ) {}

  async getAllContacts(): Promise<TaskerContactsDocument[]> {
    // Method to fetch all Policy
    const contactsDoc = await this.taskerContactsModel.find().exec(); // Query the database to get all documents
    return contactsDoc.map((d) => d.toJSON()); // Map the documents to plain JavaScript objects and return
  }
}