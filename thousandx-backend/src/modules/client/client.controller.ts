import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ClientService } from './client.service';
import { CreateClientDto } from '../client/dto/create-client.dto';
import { ApiBadRequestResponse, ApiCreatedResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UpdateClientDto } from '../client/dto/update-client.dto';
import { Client } from '../client/schemas/client.schema';
import { MobilePhoneLocale } from 'validator';

@ApiTags('Client')
@Controller('client')
export class ClientController {

    constructor(private readonly usersService: ClientService){}

    @Get()
    @ApiOperation({summary: 'Get all clients'})
    async findAll(): Promise<Client[]> {
        return this.usersService.findAll();
    }

    @Get(':mobileNo')
    @ApiOperation({summary: 'Get one client'})
    async findOne(@Param('mobileNo') mobileNo: MobilePhoneLocale): Promise<Client> {
        return this.usersService.findOne(mobileNo);
    }
    
    @Post()
    @ApiOperation({summary: 'Create a new client'})
    @ApiCreatedResponse({description: 'Created user object as response'})
    @ApiBadRequestResponse({description: 'User cannot register. Try again!'})
    async create(@Body() createClientDto: CreateClientDto){
        return this.usersService.create(createClientDto);
    }

    @Patch(':id')
    @ApiOperation({summary: 'Update a client'})
    async update(@Param('id') id: string, @Body() updateClientDto: UpdateClientDto) {
        return this.usersService.update(id, updateClientDto);
    }

    @Delete(':id')
    @ApiOperation({summary: 'Delete a client'})
    async delete(@Param('id') id: string) {
        return this.usersService.delete(id);
    }
}
