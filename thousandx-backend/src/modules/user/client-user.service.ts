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
import { MasterData, MasterDataDocument } from "../db-module/schemas/masterdata.schema";

@Injectable()
export class ClientService {
  constructor(
    @InjectModel(Client.name)
    private readonly clientUserModel: Model<ClientDocument>,
    @InjectModel(MasterData.name)
    private readonly masterDataModel: Model<MasterDataDocument>,
  ) {}

  async findTotalUsers(): Promise<number> {
    return this.clientUserModel.countDocuments().exec();
  }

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

  async getUserChatCard(phone: string): Promise<object> {
    const existingUser = await this.clientUserModel
      .findOne({ phone: phone })
      .exec();
    if (!existingUser) {
      throw new BadRequestException("This mobile number is not registered.");
    }
    return {
      firstName: existingUser.firstName,
      lastName: existingUser.lastName,
      profilePic: existingUser.profilePic,
    };
  }

  async getAddress(id: string): Promise<Array<string>> {
    const existingUser = await this.clientUserModel.findOne({ _id: id });
    if (!existingUser) {
      throw new BadRequestException("This mobile number is not registered.");
    }
    return existingUser.toJSON().address;
  }

  async deleteAddress(id: string, index: number): Promise<string> {
    const existingUser = await this.clientUserModel.findOne({ _id: id });
    //remove element from array
    existingUser.address.splice(index, 1);
    let updateAddress = { address: existingUser.address };

    // update address list array
    await this.clientUserModel
      .findByIdAndUpdate(id, updateAddress, { new: true })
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

  // Get client details for admin panel
  async getClientDetails(): Promise<any> {
    const clientDoc: ClientDocument[] = await this.clientUserModel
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
      .populate("homeTown", { _id: 0, name: 1 }, this.masterDataModel)
      .exec();

    const clientDetails = clientDoc.map((d) => d.toJSON());
    const result: Array<object> = [];

    clientDetails.forEach((client) => {
      result.push({
        name: client.firstName + " " + client.lastName,
        status: client.status,
        phone: client.phone,
        email: client.email,
        city: (client.homeTown as any).name.en,
      });
    });

    return result;
  }
}
