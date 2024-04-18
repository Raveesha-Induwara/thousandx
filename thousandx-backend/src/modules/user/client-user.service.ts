import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import {
  ClientDocument,
  Client,
} from "../db-module/schemas/client-user.schema";
import { UpdateClientAddressDto, UpdateClientDto } from "./dto/update-user.dto";
import { IsEmailOptions } from "validator";
import { Otp, OtpDocument } from "../db-module/schemas/otp.schema";

@Injectable()
export class ClientService {
  constructor(
    @InjectModel(Client.name)
    private readonly clientUserModel: Model<ClientDocument>,
    @InjectModel(Otp.name)
    private readonly otpModel: Model<OtpDocument>,
  ) {}

  async findUsers(): Promise<Client[]> {
    const userList = this.clientUserModel.find().exec();
    return userList;
  }

  async getUserDetails(id: string): Promise<object> {
    const existingUser = await this.clientUserModel.findOne({ _id: id }).exec();
    if (!existingUser) {
      throw new BadRequestException("This mobile number is not registered.");
    }
    return {
      firstName: existingUser.firstName,
      lastName: existingUser.lastName,
      email: existingUser.email,
      profilePic: existingUser.profilePic,
    };
  }

  async getAddress(phone: string): Promise<Array<string>> {
    const existingUser = await this.clientUserModel.findOne({ phone: phone });
    if (!existingUser) {
      throw new BadRequestException("This mobile number is not registered.");
    }
    return existingUser.toJSON().address;
  }

  async deleteAddress(phone: string, index: number): Promise<string> {
    const existingUser = await this.clientUserModel.findOne({ phone: phone });
    if (existingUser.address.length == 0) {
      return "No address available";
    }
    //remove element from array
    existingUser.address.splice(index, 1);
    let updateAddress = { address: existingUser.address };

    // update address list array
    await this.clientUserModel
      .findByIdAndUpdate(existingUser._id, updateAddress, { new: true })
      .exec();
    return "Address deleted";
  }

  async findEmail(email: IsEmailOptions): Promise<string> {
    const existingUser = await this.clientUserModel.findOne({ email: email });
    if (!existingUser) {
      throw new BadRequestException("This email is not registered.");
    }
    return existingUser.email;
  }

  // async createUser(createClientDto: CreateClientDto): Promise<Client> {
  //   const user = await this.clientUserModel.findOne({
  //     mobileNo: createClientDto.mobileNo,
  //   });
  //   if (user) {
  //     throw new BadRequestException(
  //       "This mobile number is already registered.",
  //     );
  //   }
  //   let verifyCode: string = Math.floor(1000 + Math.random() * 9000).toString();
  //   createClientDto.verificationCode = verifyCode;
  //   const createdUser = await this.clientUserModel.create(createClientDto);
  //   return createdUser.save();
  // }

  // async loginUser(mobileNo: string): Promise<string> {
  //   const user = await this.clientUserModel.findOne({
  //     mobileNo: mobileNo,
  //   });
  //   if (!user) {
  //     throw new BadRequestException("This mobile number is not registered.");
  //   }
  //   return "Valid number";
  // }

  async updateUser(
    phone: string,
    updateClientDto: UpdateClientDto,
  ): Promise<string> {
    const existingUser = await this.clientUserModel
      .findOne({ phone: phone })
      .exec();

    if (!existingUser) {
      throw new NotFoundException("Phone number is not registered");
    }

    await this.clientUserModel
      .findByIdAndUpdate(existingUser._id, updateClientDto, { new: true })
      .exec();
    return "SUCCESS";
  }

  async updateUserAddress(
    phone: string,
    request: UpdateClientAddressDto,
  ): Promise<string> {
    const existingUser = await this.clientUserModel
      .findOne({ phone: phone })
      .exec();

    if (!existingUser) {
      throw new NotFoundException("Phone number is not registered");
    }
    // add new address to the array
    existingUser.address.push(request.address);
    let newAddressObject = { address: existingUser.address };

    // update address list array
    await this.clientUserModel
      .findByIdAndUpdate(existingUser._id, newAddressObject, { new: true })
      .exec();
    return "SUCCESS";
  }

  async deleteUser(id: string): Promise<Client> {
    const deletedUser = await this.clientUserModel
      .findByIdAndDelete({ _id: id })
      .exec();
    return deletedUser;
  }
}
