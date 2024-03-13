import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { ClientController } from "./client.controller";
import { ClientService } from "./client.service";
import { Client, ClientSchema } from "./schemas/client.schema";
import { ServiceProvider, ServiceProviderSchema } from "./schemas/service-provider.schema";
import { ServiceProviderController } from "./service-provider.controller";
import { ServiceProviderService } from "./service-provider.service";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Client.name, schema: ClientSchema },
      { name: ServiceProvider.name, schema: ServiceProviderSchema },
    ]),
  ],
  controllers: [ClientController, ServiceProviderController],
  providers: [ClientService, ServiceProviderService],
  exports: [ClientService, ServiceProviderService],
})
export class UserModule {}
