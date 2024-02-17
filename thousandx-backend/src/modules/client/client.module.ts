import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ClientController } from './client.controller';
import { ClientService } from './client.service';
import { ClientSchema } from '../client/schemas/client.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: 'client', schema: ClientSchema }])],
  controllers: [ClientController],
  providers: [ClientService],
  exports: [ClientService],
})
export class ClientModule {}
