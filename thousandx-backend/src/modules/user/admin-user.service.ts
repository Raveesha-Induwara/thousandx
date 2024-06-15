import { Injectable } from "@nestjs/common";
import { Model } from "mongoose";
import {
  Tasker,
  TaskerDocument,
} from "../db-module/schemas/tasker-user.schema";
import { InjectModel } from "@nestjs/mongoose";
import {
  Client,
  ClientDocument,
} from "../db-module/schemas/client-user.schema";

@Injectable()
export class AdminService {
  constructor(
    @InjectModel(Tasker.name)
    private readonly taskerModel: Model<TaskerDocument>,
    @InjectModel(Client.name)
    private readonly clientModel: Model<ClientDocument>,
  ) {}

  async findClients(): Promise<any> {
    const clientDoc: ClientDocument[] = await this.clientModel
      .find(
        {},
        {
          _id: 1,
          firstName: 1,
          lastName: 1,
          status: 1,
          email: 1,
          phone: 1,
        },
      )
      .exec();

    return clientDoc.map((d) => d.toJSON());
  }

  async findTaskers(): Promise<any> {
    const taskerDoc: TaskerDocument[] = await this.taskerModel
      .find(
        {},
        {
          _id: 1,
          firstName: 1,
          lastName: 1,
          homeTown: 1,
          phone: 1,
          status: 1,
          serviceCategory: 1,
          subServiceCategory: 1,
          noOfReviews: 1,
          averageRate: 1,
          profilePic: 1,
          serviceCharge: 1,
        },
      )
      .exec();

    return taskerDoc.map((d) => d.toJSON());
  }
}
