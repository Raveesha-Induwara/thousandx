import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { ClientQuectionDocument, ClientQuestion } from "../db-module/schemas/client-quection.schema" // Assuming you have a schema defined

@Injectable() // Injectable decorator to mark the class as a service
export class ClientQuestionService {
  constructor(
    @InjectModel(ClientQuestion.name) // Inject the Mongoose model for ClientQuestion
    private clientQuestionModel: Model<ClientQuectionDocument>, // Define a private property to hold the injected model
  ) {}

  async getAllQuestions(): Promise<ClientQuestion[]> {
    // Method to fetch all questions
    const quectionDoc = await this.clientQuestionModel.find().exec(); // Query the database to get all documents
    return quectionDoc.map((d) => d.toJSON()); // Map the documents to plain JavaScript objects and return
  }
}
