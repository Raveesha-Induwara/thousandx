import { Injectable, NotFoundException } from "@nestjs/common";
import mongoose from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { Tasker } from "../db-module/schemas/tasker-user.schema";
import { TaskerDocument } from "../db-module/schemas/tasker-user.schema";
import { UpdateTaskerDto } from "./dto/update-user.dto";
import {
  MasterData,
  MasterDataDocument,
} from "../db-module/schemas/masterdata.schema";

@Injectable()
export class TaskerService {
  constructor(
    @InjectModel(Tasker.name)
    private readonly taskerModel: mongoose.Model<TaskerDocument>,
    @InjectModel(MasterData.name)
    private readonly masterDataModel: mongoose.Model<MasterDataDocument>,
  ) {}

  async findTotalTasker(): Promise<number> {
    return this.taskerModel.countDocuments().exec();
  }

  // Get details of all service providers
  async findAllTasker(): Promise<Tasker[]> {
    const taskerDoc: TaskerDocument[] = await this.taskerModel
      .find(
        {},
        {
          _id: 1,
          firstName: 1,
          lastName: 1,
          homeTown: 1,
          serviceCategory: 1,
          subServiceCategory: 1,
          noOfReviews: 1,
          averageRate: 1,
          profilePic: 1,
          serviceCharge: 1,
        },
      )
      .exec();

    let taskerList: TaskerDocument[] = [];
    taskerDoc.forEach((element) => {
      try {
        if (element.serviceCategory != undefined) taskerList.push(element);
      } catch (error) {
        console.log(error);
      }
    });
    return taskerList.map((d) => d.toJSON());
  }

  async findTasker(category: string, location: string): Promise<any> {
    if (category == "All" && location == "All island") {
      return this.findAllTasker();
    } else if (category == "All") {
      const taskerDoc: TaskerDocument[] = await this.taskerModel
        .find(
          { homeTown: location },
          {
            _id: 1,
            firstName: 1,
            lastName: 1,
            subServiceCategory: 1,
            profilePic: 1,
            homeTown: 1,
            serviceCharge: 1,
            averageRate: 1,
            noOfReviews: 1,
          },
        )
        .exec();
      return taskerDoc.map((d) => d.toJSON());
    } else if (category != "All" && location == "All island") {
      const taskerDoc: TaskerDocument[] = await this.taskerModel
        .find(
          { serviceCategory: category },
          {
            _id: 1,
            firstName: 1,
            lastName: 1,
            subServiceCategory: 1,
            profilePic: 1,
            homeTown: 1,
            serviceCharge: 1,
            averageRate: 1,
            noOfReviews: 1,
          },
        )
        .exec();
      return taskerDoc.map((d) => d.toJSON());
    } else {
      const taskerDoc: TaskerDocument[] = await this.taskerModel
        .find(
          { serviceCategory: category, homeTown: location },
          {
            _id: 1,
            firstName: 1,
            lastName: 1,
            subServiceCategory: 1,
            profilePic: 1,
            homeTown: 1,
            serviceCharge: 1,
            averageRate: 1,
            noOfReviews: 1,
          },
        )
        .exec();
      return taskerDoc.map((d) => d.toJSON());
    }
  }

  async SearchTasker(name: string): Promise<any> {
    const taskerDoc1: TaskerDocument[] = await this.taskerModel.find(
      {
        firstName: name,
      },
      {
        _id: 1,
        firstName: 1,
        lastName: 1,
        subServiceCategory: 1,
        profilePic: 1,
        homeTown: 1,
        serviceCharge: 1,
        averageRate: 1,
        noOfReviews: 1,
      },
    );
    const taskerDoc2: TaskerDocument[] = await this.taskerModel.find(
      {
        lastName: name,
      },
      {
        _id: 1,
        firstName: 1,
        lastName: 1,
        subServiceCategory: 1,
        profilePic: 1,
        homeTown: 1,
        serviceCharge: 1,
        averageRate: 1,
        noOfReviews: 1,
      },
    );
    taskerDoc1.push(...taskerDoc2);
    return taskerDoc1.map((d) => d.toJSON());
  }

  async getDetails(id: string): Promise<Tasker> {
    const tasker = await this.taskerModel.findOne({ _id: id }).exec();
    if (!tasker) {
      throw new NotFoundException("Invalid Tasker ID");
    }
    return tasker.toJSON();
  }

  async getPersonalDetails(id: string): Promise<object> {
    const tasker = await this.taskerModel
      .findOne(
        { _id: id },
        {
          _id: 0,
          firstName: 1,
          lastName: 1,
          NIC: 1,
          email: 1,
          district: 1,
          homeTown: 1,
          profilePic: 1,
        },
      )
      .exec();
    if (!tasker) {
      throw new NotFoundException("Invalid Tasker ID");
    }
    return tasker.toJSON();
  }

  async getBusinessDetails(id: string): Promise<object> {
    const tasker = await this.taskerModel
      .findOne(
        { _id: id },
        {
          _id: 0,
          firstName: 1,
          businessRegNo: 1,
          email: 1,
          address: 1,
          district: 1,
          homeTown: 1,
          profilePic: 1,
        },
      )
      .exec();
    if (!tasker) {
      throw new NotFoundException("Invalid Tasker ID");
    }
    return tasker.toJSON();
  }

  async getServiceDetails(id: string): Promise<object> {
    const tasker = await this.taskerModel
      .findOne(
        { _id: id },
        {
          _id: 0,
          serviceCategory: 1,
          subServiceCategory: 1,
          serviceType: 1,
          serviceCharge: 1,
          description: 1,
        },
      )
      .exec();
    if (!tasker) {
      throw new NotFoundException("Invalid Tasker ID");
    }
    return tasker.toJSON();
  }

  async getProfileURL(phone: string): Promise<object> {
    const tasker = await this.taskerModel.findOne({ phone: phone }).exec();
    if (!tasker) {
      throw new NotFoundException("Invalid Tasker ID");
    }
    const result = {
      firstName: tasker.firstName,
      lastName: tasker.lastName,
      profilePic: tasker.profilePic ? tasker.profilePic : "undefined",
    };
    return result;
  }

  async updatedTasker(
    id: string,
    updateTaskerDto: UpdateTaskerDto,
  ): Promise<Tasker> {
    const updatedTasker = await this.taskerModel
      .findByIdAndUpdate(id, updateTaskerDto, { new: true })
      .exec();
    return updatedTasker.toJSON();
  }

  async updatedJobCount(id: string): Promise<string> {
    const tasker = await this.taskerModel.findOne({ _id: id }).exec();
    if (!tasker) {
      throw new NotFoundException("Invalid Tasker ID");
    }
    tasker.completeJobs = tasker.completeJobs + 1;
    await tasker.save();
    return "successfully updated job count";
  }

  async deleteTasker(id: string): Promise<Tasker> {
    const deletedTasker = await this.taskerModel
      .findByIdAndDelete({ _id: id })
      .exec();
    return deletedTasker.toJSON();
  }

  // Get all tasker data for admin panel
  async getTaskerDetails(): Promise<any> {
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
      .populate("homeTown", { _id: 0, name: 1 }, this.masterDataModel)
      .populate("serviceCategory", { _id: 0, name: 1 }, this.masterDataModel)
      .populate("subServiceCategory", { _id: 0, name: 1 }, this.masterDataModel)
      .exec();

    const taskerDetails = taskerDoc.map((d) => d.toJSON());
    const result: Array<object> = [];

    taskerDetails.forEach((tasker) => {
      result.push({
        name: tasker.firstName + " " + tasker.lastName,
        city: (tasker.homeTown as any).name.en,
        phone: tasker.phone,
        email: tasker.email,
        status: tasker.status,
        serviceCategory: (tasker.serviceCategory as any).name.en,
        subServiceCategory: (tasker.subServiceCategory as any).name.en,
        serviceType: tasker.serviceType,
      });
    });

    return result;
  }
}
