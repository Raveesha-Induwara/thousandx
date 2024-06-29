import { Injectable } from "@nestjs/common";
import { Model } from "mongoose";
import { Admin, AdminDocument } from "../db-module/schemas/admin-user.schema";
import { InjectModel } from "@nestjs/mongoose";

@Injectable()
export class AdminService {
  constructor(
    @InjectModel(Admin.name)
    private readonly adminModel: Model<AdminDocument>,
  ) {}

  async getUsersCount(): Promise<number> {
    return this.adminModel.countDocuments().exec();
  }

  async getAdminUserDetails(): Promise<any> {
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
