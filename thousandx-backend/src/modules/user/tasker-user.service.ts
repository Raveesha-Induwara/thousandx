import { Injectable, NotFoundException } from "@nestjs/common";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { Tasker } from "../db-module/schemas/tasker-user.schema";
import { TaskerDocument } from "../db-module/schemas/tasker-user.schema";
import { UpdateTaskerDto } from "./dto/update-user.dto";

@Injectable()
export class TaskerService {
  constructor(
    @InjectModel(Tasker.name)
    private readonly taskerModel: Model<TaskerDocument>,
  ) {}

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
    } else if (category != "All" && location == "All island") {
      const taskerDoc: TaskerDocument[] = await this.taskerModel
        .find({ serviceCategory: category })
        .exec();
      return taskerDoc.map((d) => d.toJSON());
    } else {
      const taskerDoc: TaskerDocument[] = await this.taskerModel
        .find({ serviceCategory: category, homeTown: location })
        .exec();
      return taskerDoc.map((d) => d.toJSON());
    }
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

  // async createUser(request: CreateTaskerDto): Promise<Tasker> {
  //   const user = await this.taskerModel.findOne({
  //     mobileNo: request.phone,
  //   });
  //   if (user) {
  //     throw new BadRequestException(
  //       "This mobile number is already registered.",
  //     );
  //   }
  //   // let verifyCode: string = Math.floor(1000 + Math.random() * 9000).toString();
  //   // createTaskerDto.verificationCode = verifyCode;

  //   const tasker: Tasker = {
  //     _id: uuid(),
  //     phone: request.phone,
  //     status: "Active",
  //     firstName: request.firstName,
  //     lastName: request.lastName,
  //     district: request.district,
  //     homeTown: request.homeTown,
  //     serviceCategory: request.serviceCategory,
  //     subServiceCategory: request.subServiceCategory,
  //     averageRate: request.rating,
  //     noOfReviews: request.noOfReviews,
  //   };

  //   const createdUser = await this.taskerModel.create(tasker);
  //   return createdUser;
  // }

  async updatedTasker(
    id: string,
    updateTaskerDto: UpdateTaskerDto,
  ): Promise<Tasker> {
    const updatedTasker = await this.taskerModel
      .findByIdAndUpdate(id, updateTaskerDto, { new: true })
      .exec();
    return updatedTasker.toJSON();
  }

  async deleteTasker(id: string): Promise<Tasker> {
    const deletedTasker = await this.taskerModel
      .findByIdAndDelete({ _id: id })
      .exec();
    return deletedTasker.toJSON();
  }
}
