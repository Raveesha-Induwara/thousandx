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
import { Admin, AdminDocument } from "../db-module/schemas/admin-user.schema";

@Injectable()
export class AdminService {
  constructor(
    @InjectModel(Tasker.name)
    private readonly taskerModel: Model<TaskerDocument>,
    @InjectModel(Client.name)
    private readonly clientModel: Model<ClientDocument>,
    @InjectModel(Admin.name)
    private readonly adminModel: Model<AdminDocument>,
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
          homeTown: 1,
        },
      )
      .exec();

    const clientDetails = clientDoc.map((d) => d.toJSON());
    const result: Array<object> = [];
    //const id = useMasterData();

    clientDetails.forEach((client) => {
      result.push({
        name: client.firstName + " " + client.lastName,
        status: client.status,
        phone: client.phone,
        email: client.email,
        city: client.homeTown,
      });
    });

    return result;
  }

  async findTaskers(): Promise<any> {
    const taskerDoc: TaskerDocument[] = await this.taskerModel
      .find(
        {},
        {
          _id: 0,
          firstName: 1,
          lastName: 1,
          homeTown: 1,
          phone: 1,
          email: 1,
          status: 1,
          serviceCategory: 1,
          subServiceCategory: 1,
          serviceType: 1,
        },
        { sort: { firstName: 1 } },
      )
      .exec();

    const taskerDetails = taskerDoc.map((d) => d.toJSON());
    const result: Array<object> = [];

    taskerDetails.forEach((tasker) => {
      result.push({
        name: tasker.firstName + " " + tasker.lastName,
        city: tasker.homeTown,
        phone: tasker.phone,
        email: tasker.email,
        status: tasker.status,
        serviceCategory: tasker.serviceCategory,
        subServiceCategory: tasker.subServiceCategory,
        serviceType: tasker.serviceType,
      });
    });

    return result;
  }

  async findAdminUsers(): Promise<any> {
    const adminDoc: AdminDocument[] = await this.adminModel
      .find(
        {},
        {
          _id: 0,
          firstName: 1,
          lastName: 1,
          status: 1,
          email: 1,
        },
        { sort: { firstName: 1 } },
      )
      .exec();

    const adminDetails = adminDoc.map((d) => d.toJSON());
    const result: Array<object> = [];

    adminDetails.forEach((tasker) => {
      result.push({
        name: tasker.firstName + " " + tasker.lastName,
        email: tasker.email,
        status: tasker.status,
      });
    });

    return result;
  }
}
