import { BadRequestException, Injectable } from "@nestjs/common";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import {
  ClientUserDocument,
  ClientUser,
} from "../db-module/schemas/client-user.schema";
import { UpdateClientDto } from "./dto/update-user.dto";
import { IsEmailOptions } from "validator";
import { Otp, OtpDocument } from "../db-module/schemas/otp.schema";

@Injectable()
export class ClientService {
  constructor(
    @InjectModel(ClientUser.name)
    private readonly userModel: Model<ClientUserDocument>,
    @InjectModel(Otp.name)
    private readonly otpModel: Model<OtpDocument>,
  ) {}

  async findUsers(): Promise<ClientUser[]> {
    return this.userModel.find().exec();
  }

  async findUserId(mobileNo: string): Promise<any> {
    const user = this.userModel.findOne({ mobileNo: mobileNo }).exec();
    if (!user) {
      throw new BadRequestException("This mobile number is not registered.");
    }
    return (await user)._id;
  }

  async getOtp(phone: string): Promise<string> {
    const user = await this.otpModel.findOne({ phone: phone });
    if (!user) {
      throw new BadRequestException("This email is not registered.");
    }
    return user.otp;
  }

  async findEmail(email: IsEmailOptions): Promise<string> {
    const user = await this.userModel.findOne({ email: email });
    if (!user) {
      throw new BadRequestException("This email is not registered.");
    }
    return user.email;
  }

  // async createUser(createClientDto: CreateClientDto): Promise<Client> {
  //   const user = await this.userModel.findOne({
  //     mobileNo: createClientDto.mobileNo,
  //   });
  //   if (user) {
  //     throw new BadRequestException(
  //       "This mobile number is already registered.",
  //     );
  //   }
  //   let verifyCode: string = Math.floor(1000 + Math.random() * 9000).toString();
  //   createClientDto.verificationCode = verifyCode;
  //   const createdUser = await this.userModel.create(createClientDto);
  //   return createdUser.save();
  // }

  // async loginUser(mobileNo: string): Promise<string> {
  //   const user = await this.userModel.findOne({
  //     mobileNo: mobileNo,
  //   });
  //   if (!user) {
  //     throw new BadRequestException("This mobile number is not registered.");
  //   }
  //   return "Valid number";
  // }

  async updateUser(
    id: string,
    updateClientDto: UpdateClientDto,
  ): Promise<ClientUser> {
    const updatedUser = await this.userModel
      .findByIdAndUpdate(id, updateClientDto, { new: true })
      .exec();
    return updatedUser;
  }

  async deleteUser(id: string): Promise<ClientUser> {
    const deletedUser = await this.userModel
      .findByIdAndDelete({ _id: id })
      .exec();
    return deletedUser;
  }
}
