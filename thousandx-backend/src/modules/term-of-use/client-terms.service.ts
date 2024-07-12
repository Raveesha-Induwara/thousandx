import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import {
  ClientTermsDocument,
  ClientTerms,
} from "../db-module/schemas/client-terms.schema"; // Assuming you have a schema defined

@Injectable() // Injectable decorator to mark the class as a service
export class ClientTermsService {
  constructor(
    @InjectModel(ClientTerms.name) // Inject the Mongoose model for ClientTerms
    private clientTermsModel: Model<ClientTermsDocument>, // Define a private property to hold the injected model
  ) {}

  async getAllTerms(): Promise<ClientTermsDocument[]> {
    // Method to fetch all Policy
    const termsDoc = await this.clientTermsModel.find().exec(); // Query the database to get all documents
    return termsDoc.map((d) => d.toJSON()); // Map the documents to plain JavaScript objects and return
  }
}
