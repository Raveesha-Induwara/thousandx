import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import {
  ClientPolicyDocument,
  ClientPolicy,
} from "../db-module/schemas/client-policy.schema"; // Assuming you have a schema defined

@Injectable() // Injectable decorator to mark the class as a service
export class ClientPolicyService {
  constructor(
    @InjectModel(ClientPolicy.name) // Inject the Mongoose model for ClientPolicy
    private clientPolicyModel: Model<ClientPolicyDocument>, // Define a private property to hold the injected model
  ) {}

  async getAllPolicy(): Promise<ClientPolicyDocument[]> {
    // Method to fetch all Policy
    const policyDoc = await this.clientPolicyModel.find().exec(); // Query the database to get all documents
    return policyDoc.map((d) => d.toJSON()); // Map the documents to plain JavaScript objects and return
  }
}
