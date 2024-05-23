import { Body, Controller, Delete, Get, Param, Patch } from "@nestjs/common";
import { ClientService } from "./client-user.service";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { UpdateClientAddressDto, UpdateClientDto } from "./dto/update-user.dto";
import { Client } from "../db-module/schemas/client-user.schema";
import { IsEmailOptions } from "validator";

@ApiTags("Client")
@Controller("client")
export class ClientController {
  constructor(private readonly usersService: ClientService) {}

  @Get()
  @ApiOperation({ summary: "Get all client users" })
  async findUsers(): Promise<Client[]> {
    return this.usersService.findUsers();
  }
  //Get the particular client name and email
  @Get("/:id")
  @ApiOperation({ summary: "Get client name and email using id" })
  async getUserDetails(@Param("id") id: string): Promise<object> {
    return this.usersService.getUserDetails(id);
  }
  //Get the particular client address
  @Get("/address/:phone")
  @ApiOperation({ summary: "Get client address" })
  async getAddress(@Param("phone") phone: string): Promise<Array<string>> {
    return this.usersService.getAddress(phone);
  }
  //Get the particular client chat details
  @Get("chat/:phone")
  @ApiOperation({ summary: "Get client chat name image" })
  async getUserChatCard(@Param("phone") phone: string): Promise<object> {
    return this.usersService.getUserChatCard(phone);
  }
  //update a particular client address
  @Patch("/address/:phone")
  @ApiOperation({ summary: "Update client address" })
  async addAddress(
    @Param("phone") phone: string,
    @Body() request: UpdateClientAddressDto,
  ): Promise<string> {
    return this.usersService.updateUserAddress(phone, request);
  }
  //Delete a particular client address
  @Delete("/address/:phone/:index")
  @ApiOperation({ summary: "Delete client address" })
  async deleteAddress(
    @Param("phone") phone: string,
    @Param("index") index: number,
  ): Promise<string> {
    return this.usersService.deleteAddress(phone, index);
  }

  @Get("/recover/:email")
  @ApiOperation({ summary: "Find a user using email" })
  async findEmail(@Param("email") email: IsEmailOptions): Promise<string> {
    return this.usersService.findEmail(email);
  }

  @Patch(":phone")
  @ApiOperation({ summary: "Update a client user details" })
  async updateUser(
    @Param("phone") phone: string,
    @Body() updateClientDto: UpdateClientDto,
  ) {
    return this.usersService.updateUser(phone, updateClientDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete a client user" })
  async deleteUser(@Param("id") id: string) {
    return this.usersService.deleteUser(id);
  }
}
