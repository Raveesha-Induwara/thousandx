import { BadRequestException, Injectable } from "@nestjs/common";
import { v4 as uuid } from "uuid";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { TaskerUser } from "../db-module/schemas/tasker-user.schema";
import { TaskerUserDocument } from "../db-module/schemas/tasker-user.schema";
import { CreateServiceProviderDto } from "./dto/create-user.dto";
import { UpdateServiceProviderDto } from "./dto/update-user.dto";

@Injectable()
export class ServiceProviderService {
  constructor(
    @InjectModel(TaskerUser.name)
    private readonly userModel: Model<TaskerUserDocument>,
  ) {}

  // Get specific data from all service providers
  async findUsers(): Promise<TaskerUser[]> {
    return this.userModel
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
          rating: 1,
        },
      )
      .exec();
  }

  async findUserId(category: string): Promise<any> {
    if(category == 'All'){
      return this.userModel.find().exec();
    }
    const user = this.userModel.find({ serviceCategory: category }).exec();
    if (!user) {
      return ("No available service providers");
    }
    return (await user);
  }

  // async findOTPCode(mobileNo: string): Promise<string> {
  //   const user = await this.userModel.findOne({ mobileNo: mobileNo });
  //   if (!user) {
  //     throw new BadRequestException("This mobile number is not registered.");
  //   }
  //   return user.verificationCode;
  // }

  async createUser(request: CreateServiceProviderDto): Promise<TaskerUser> {
    const user = await this.userModel.findOne({
      mobileNo: request.phone,
    });
    if (user) {
      throw new BadRequestException(
        "This mobile number is already registered.",
      );
    }
    // let verifyCode: string = Math.floor(1000 + Math.random() * 9000).toString();
    // createServiceProviderDto.verificationCode = verifyCode;

    const tasker: TaskerUser = {
      _id: uuid(),
      phone: request.phone,
      status: "Active",
      firstName: request.firstName,
      lastName: request.lastName,
      district: request.district,
      homeTown: request.homeTown,
      serviceCategory: request.serviceCategory,
      subServiceCategory: request.subServiceCategory,
      rating: request.rating,
      noOfReviews: request.noOfReviews
    };

    const createdUser = await this.userModel.create(tasker);
    return createdUser;
  }

  async updateUser(
    id: string,
    updateServiceProviderDto: UpdateServiceProviderDto,
  ): Promise<TaskerUser> {
    const updatedUser = await this.userModel
      .findByIdAndUpdate(id, updateServiceProviderDto, { new: true })
      .exec();
    return updatedUser;
  }

  async deleteUser(id: string): Promise<TaskerUser> {
    const deletedUser = await this.userModel
      .findByIdAndDelete({ _id: id })
      .exec();
    return deletedUser;
  }
}
