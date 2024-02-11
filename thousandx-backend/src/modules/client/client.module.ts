import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersController } from './client.controller';
import { UsersService } from './client.service';
import { ClientSchema } from '../client/schemas/client.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: 'client', schema: ClientSchema }])],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UserModule {}
