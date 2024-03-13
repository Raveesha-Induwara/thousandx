import { BadRequestException, Injectable } from "@nestjs/common";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import {
  Client,
  ClientDocument,
} from "src/modules/user/schemas/client.schema";
import { v4 as uuid } from "uuid";
import { CreateClientDto } from "./dto/create-user.dto";
import { UpdateClientDto } from "./dto/update-user.dto";
import { MobilePhoneLocale } from "validator";

@Injectable()
export class ClientService {
  constructor(
    @InjectModel(Client.name)
    private readonly userModel: Model<ClientDocument>,
  ) {}

  async findUsers(): Promise<Client[]> {
    return this.userModel.find().exec();
  }

  async findUserId(mobileNo: string): Promise<any> {
    const user = this.userModel.findOne({mobileNo: mobileNo}).exec();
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

  async createUser(createClientDto: CreateClientDto): Promise<Client> {
    const user = await this.userModel.findOne({
      mobileNo: createClientDto.mobileNo,
    });
    if (user) {
      throw new BadRequestException(
        "This mobile number is already registered.",
      );
    }
    let verifyCode: string = Math.floor(1000 + Math.random() * 9000).toString();
    createClientDto.verificationCode = verifyCode;
    createClientDto.clientID = uuid();
    const createdUser = await this.userModel.create(createClientDto);
    return createdUser.save();
  }

  async updateUser(
    id: string,
    updateClientDto: UpdateClientDto,
  ): Promise<Client> {
    const updatedUser = await this.userModel
      .findByIdAndUpdate(id, updateClientDto, { new: true })
      .exec();
    return updatedUser;
  }

  async deleteUser(id: string): Promise<Client> {
    const deletedUser = await this.userModel
      .findByIdAndDelete({ _id: id })
      .exec();
    return deletedUser;
  }
}
