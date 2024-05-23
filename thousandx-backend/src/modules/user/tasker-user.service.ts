import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { v4 as uuid } from "uuid";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { Tasker } from "../db-module/schemas/tasker-user.schema";
import { TaskerDocument } from "../db-module/schemas/tasker-user.schema";
import { CreateTaskerDto } from "./dto/create-user.dto";
import { UpdateTaskerDto } from "./dto/update-user.dto";

@Injectable()
export class TaskerService {
  constructor(
    @InjectModel(Tasker.name)
    private readonly userModel: Model<TaskerDocument>,
  ) {}

  // Get details of all service providers
  async findAllTasker(): Promise<Tasker[]> {
    const taskerDoc: TaskerDocument[] = await this.userModel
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
        },
      )
      .exec();
    return taskerDoc.map((d) => d.toJSON());
  }

  async findTasker(category: string): Promise<any> {
    if (category == "All") {
      return this.findAllTasker();
    }
    const taskerDoc: TaskerDocument[] = await this.userModel
      .find({ serviceCategory: category })
      .exec();
    // if (taskerDoc.length == 0) {
    //   return "No available service providers";
    // }
    return taskerDoc.map((d) => d.toJSON());
  }

  async findOneTasker(id: string): Promise<Tasker> {
    const tasker = await this.userModel.findOne({ _id: id }).exec();
    if (!tasker) {
      throw new NotFoundException("Invalid Tasker ID");
    }
    return tasker.toJSON();
  }

  async getProfileURL(phone: string): Promise<object> {
    const tasker = await this.userModel.findOne({ phone: phone }).exec();
    if (!tasker) {
      throw new NotFoundException("Invalid Tasker ID");
    }
    const result = {
      firstName: tasker.firstName,
      lastName: tasker.lastName,
      profilePic: tasker.profilePic ? tasker.profilePic : 'undefined'
    }
    return result;
  }

  async createUser(request: CreateTaskerDto): Promise<Tasker> {
    const user = await this.userModel.findOne({
      mobileNo: request.phone,
    });
    if (user) {
      throw new BadRequestException(
        "This mobile number is already registered.",
      );
    }
    // let verifyCode: string = Math.floor(1000 + Math.random() * 9000).toString();
    // createTaskerDto.verificationCode = verifyCode;

    const tasker: Tasker = {
      _id: uuid(),
      phone: request.phone,
      status: "Active",
      firstName: request.firstName,
      lastName: request.lastName,
      district: request.district,
      homeTown: request.homeTown,
      serviceCategory: request.serviceCategory,
      subServiceCategory: request.subServiceCategory,
      averageRate: request.rating,
      noOfReviews: request.noOfReviews,
    };

    const createdUser = await this.userModel.create(tasker);
    return createdUser;
  }

  async updatedTasker(
    id: string,
    updateTaskerDto: UpdateTaskerDto,
  ): Promise<Tasker> {
    const updatedTasker = await this.userModel
      .findByIdAndUpdate(id, updateTaskerDto, { new: true })
      .exec();
    return updatedTasker.toJSON();
  }

  async deleteTasker(id: string): Promise<Tasker> {
    const deletedTasker = await this.userModel
      .findByIdAndDelete({ _id: id })
      .exec();
    return deletedTasker.toJSON();
  }
}
