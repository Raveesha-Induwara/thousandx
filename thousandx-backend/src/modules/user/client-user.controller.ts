import { Body, Controller, Delete, Get, Param, Patch } from "@nestjs/common";
import { ClientService } from "./client-user.service";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { UpdateClientAddressDto, UpdateClientDto } from "./dto/update-user.dto";
import { ClientUser } from "../db-module/schemas/client-user.schema";
import { IsEmailOptions } from "validator";

@ApiTags("Client")
@Controller("client")
export class ClientController {
  constructor(private readonly usersService: ClientService) {}

  @Get()
  @ApiOperation({ summary: "Get all client users" })
  async findUsers(): Promise<ClientUser[]> {
    return this.usersService.findUsers();
  }

  @Get("/id/:mobileNo")
  @ApiOperation({ summary: "Get client id using mobile number" })
  async findUserId(@Param("mobileNo") mobileNo: string): Promise<ClientUser[]> {
    return this.usersService.findUserId(mobileNo);
  }

  @Get("/address/:phone")
  @ApiOperation({ summary: "Get client address" })
  async getAddress(@Param("phone") phone: string): Promise<Array<string>> {
    return this.usersService.getAddress(phone);
  }

  @Patch("/address/:phone")
  @ApiOperation({ summary: "Update client address" })
  async addAddress(
    @Param("phone") phone: string,
    @Body() request: UpdateClientAddressDto,
  ): Promise<string> {
    return this.usersService.updateUserAddress(phone, request);
  }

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
