import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { ApiBadRequestResponse, ApiCreatedResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './schemas/user.schema';

@ApiTags('User')
@Controller('user')
export class UsersController {

    constructor(private readonly usersService: UsersService){}

    @Get()
    @ApiOperation({summary: 'Get all users'})
    async findAll(): Promise<User[]> {
        return this.usersService.findAll();
    }

    @Get(':id')
    @ApiOperation({summary: 'Get one user'})
    async findOne(@Param('id') id: string): Promise<User> {
        return this.usersService.findOne(id);
    }
    
    @Post()
    @ApiOperation({summary: 'Create a new user'})
    @ApiCreatedResponse({description: 'Created user object as response'})
    @ApiBadRequestResponse({description: 'User cannot register. Try again!'})
    async create(@Body() createUserDto: CreateUserDto){
        return this.usersService.create(createUserDto);
    }

    @Patch(':id')
    @ApiOperation({summary: 'Update a user'})
    async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
        return this.usersService.update(id, updateUserDto);
    }

    @Delete(':id')
    @ApiOperation({summary: 'Delete a user'})
    async delete(@Param('id') id: string) {
        return this.usersService.delete(id);
    }
}
