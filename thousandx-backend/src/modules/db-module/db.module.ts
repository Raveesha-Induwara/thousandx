import {Module} from '@nestjs/common';
import {MongooseModule} from '@nestjs/mongoose';
import {ClientUserModel} from "./schemas/client-user.schema";
import {OtpModel} from "./schemas/otp.schema";
import {RefreshTokenModel} from "./schemas/refresh-token.schema";
import { AdminUserModel } from './schemas/admin-user.schema';
import { TaskerUserModel } from './schemas/tasker-user.schema';
import { ServiceModel } from './schemas/service.schema';
import { ServiceCategoryModel } from './schemas/service-category.schema';
import { TownModel } from './schemas/town.schema';
import { DistrictModel } from './schemas/district.schema';
import { BookingModel } from './schemas/booking.schema';

const models = MongooseModule.forFeature([
  ClientUserModel,
  TaskerUserModel,
  AdminUserModel,
  OtpModel,
  RefreshTokenModel,
  ServiceModel,
  ServiceCategoryModel,
  TownModel,
  DistrictModel,
  BookingModel,
]);

@Module({
  imports: [models],
  exports: [models],
})
export class DbModule {}
