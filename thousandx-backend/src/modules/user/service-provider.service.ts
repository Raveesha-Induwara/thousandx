import { BadRequestException, Injectable } from "@nestjs/common";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import {
  ServiceProvider,
  ServiceProviderDocument,
} from "src/modules/user/schemas/service-provider.schema";
import { v4 as uuid } from "uuid";
import { CreateServiceProviderDto } from "./dto/create-user.dto";
import { UpdateServiceProviderDto } from "./dto/update-user.dto";

@Injectable()
export class ServiceProviderService {
  constructor(
    @InjectModel(ServiceProvider.name)
    private readonly userModel: Model<ServiceProviderDocument>,
  ) {}

  async findUsers(): Promise<ServiceProvider[]> {
    return this.userModel.find().exec();
  }

  async findUserId(mobileNo: string): Promise<any> {
    const user = this.userModel.findOne({ mobileNo: mobileNo }).exec();
    if (!user) {
      throw new BadRequestException("This mobile number is not registered.");
    }
    return (await user)._id;
  }

  async findOTPCode(mobileNo: string): Promise<string> {
    const user = await this.userModel.findOne({ mobileNo: mobileNo });
    if (!user) {
      throw new BadRequestException("This mobile number is not registered.");
    }
    return user.verificationCode;
  }

  async createUser(
    createServiceProviderDto: CreateServiceProviderDto,
  ): Promise<ServiceProvider> {
    const user = await this.userModel.findOne({
      mobileNo: createServiceProviderDto.mobileNo,
    });
    if (user) {
      throw new BadRequestException(
        "This mobile number is already registered.",
      );
    }
    let verifyCode: string = Math.floor(1000 + Math.random() * 9000).toString();
    createServiceProviderDto.verificationCode = verifyCode;
    // createServiceProviderDto.userID = uuid();
    const createdUser = await this.userModel.create(createServiceProviderDto);
    return createdUser.save();
  }

  async updateUser(
    id: string,
    updateServiceProviderDto: UpdateServiceProviderDto,
  ): Promise<ServiceProvider> {
    const updatedUser = await this.userModel
      .findByIdAndUpdate(id, updateServiceProviderDto, { new: true })
      .exec();
    return updatedUser;
  }

  async deleteUser(id: string): Promise<ServiceProvider> {
    const deletedUser = await this.userModel
      .findByIdAndDelete({ _id: id })
      .exec();
    return deletedUser;
  }
}
