import { BadRequestException, Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Client, ClientDocument } from 'src/modules/client/schemas/client.schema';
import { CreateClientDto } from '../client/dto/create-client.dto';
import { UpdateClientDto } from '../client/dto/update-client.dto';
import { MobilePhoneLocale } from 'validator';

@Injectable()
export class ClientService {

    constructor(
        @InjectModel('client') 
        private readonly userModel: Model<ClientDocument>
    ) {}

    async create(createClientDto: CreateClientDto): Promise<Client> {
        const user = await this.findOne(createClientDto.mobileNo);
        if (user) {
            throw new BadRequestException('This mobile number is already registered.');
        }
        var verifyCode = (Math.floor(1000 + Math.random() * 9000)).toString();
        createClientDto.verificationCode = verifyCode;
        const createdUser = await this.userModel.create(createClientDto);
        return createdUser.save();
    }

    async findAll(): Promise<Client[]> {
        return this.userModel.find().exec();
    }

    async findOne(mobileNo: string): Promise<Client> {
        return this.userModel.findOne({ mobileNo: mobileNo }).exec();
    }

    async update(id: string, updateClientDto: UpdateClientDto): Promise<Client> {
        const updatedUser = await this.userModel.findByIdAndUpdate({ _id: id, updateClientDto }).exec();
        return updatedUser;
    }

    async delete(id: string): Promise<Client> {
        const deletedUser = await this.userModel.findByIdAndDelete({ _id: id }).exec();
        return deletedUser;
    }
}
