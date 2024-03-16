import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";
import { ClientService } from "./client.service";
import { CreateClientDto } from "./dto/create-user.dto";
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiOperation,
  ApiTags,
} from "@nestjs/swagger";
import { UpdateClientDto } from "./dto/update-user.dto";
import { Client } from "./schemas/client.schema";
import { IsEmailOptions } from "validator";

@ApiTags("Client")
@Controller("client")
export class ClientController {
  constructor(private readonly usersService: ClientService) {}

  @Get()
  @ApiOperation({ summary: "Get all clients" })
  async findUsers(): Promise<Client[]> {
    return this.usersService.findUsers();
  }

  @Get("/id/:mobileNo")
  @ApiOperation({ summary: "Get client id using mobile number" })
  async findUserId(@Param("mobileNo") mobileNo: string): Promise<Client[]> {
    return this.usersService.findUserId(mobileNo);
  }

  @Get(":mobileNo")
  @ApiOperation({ summary: "Get OTP code for relevant mobile number" })
  async findOTPCode(@Param("mobileNo") mobileNo: string): Promise<string> {
    return this.usersService.findOTPCode(mobileNo);
  }

  @Post()
  @ApiOperation({ summary: "Create a new client" })
  @ApiCreatedResponse({ description: "Created user object as response" })
  @ApiBadRequestResponse({ description: "User cannot register. Try again!" })
  async createUser(@Body() createClientDto: CreateClientDto): Promise<Client> {
    return this.usersService.createUser(createClientDto);
  }

  @Get("/login/:mobileNo")
  @ApiOperation({ summary: "Login a client" })
  async loginUser(@Param("mobileNo") mobileNo: string): Promise<string> {
    return this.usersService.loginUser(mobileNo);
  }

  @Get("/recover/:email")
  @ApiOperation({ summary: "Find a user using email" })
  async findEmail(@Param("email") email: IsEmailOptions): Promise<string> {
    return this.usersService.findEmail(email);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update a client" })
  async updateUser(
    @Param("id") id: string,
    @Body() updateClientDto: UpdateClientDto,
  ) {
    return this.usersService.updateUser(id, updateClientDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete a client" })
  async deleteUser(@Param("id") id: string) {
    return this.usersService.deleteUser(id);
  }
}
