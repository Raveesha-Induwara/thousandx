import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { ClientModel } from "./schemas/client-user.schema";
import { OtpModel } from "./schemas/otp.schema";
import { RefreshTokenModel } from "./schemas/refresh-token.schema";
import { TaskerModel } from "./schemas/tasker-user.schema";
import { ServiceCategoryModel } from "./schemas/service-category.schema";
import { BookingModel } from "./schemas/booking.schema";
import { ReviewsModel } from "./schemas/reviews.schema";
import { MasterDataModel } from "./schemas/masterdata.schema";
import { ConfigurationModel } from "./schemas/configuration.schema";
import { CounterModel } from "./schemas/counter.schema";
import { AdminModel } from "./schemas/admin-user.schema";
import { AdminPasswordModel } from "./schemas/admin-password.schema";
import { BookingInvoiceModel } from "./schemas/booking-invoice.schema";
import { ClientQuestionModel } from "./schemas/client-quection.schema";
import { QuotationModel } from "./schemas/quotation.schema";
import { PaymentsModel } from './schemas/payments.schema';
import { ClientNotificationsModel } from './schemas/notifications-client.schema';
import { TaskerNotificationsModel } from './schemas/notifications-tasker.schema';
import { FCMTokensModel } from "./schemas/fcm-token.schema";
import { ClientPolicyModel } from "./schemas/client-policy.schema";
import { ClientTermsModel } from "./schemas/client-terms.schema";
const models = MongooseModule.forFeature([
  ClientModel,
  TaskerModel,
  AdminModel,
  OtpModel,
  RefreshTokenModel,
  ServiceCategoryModel,
  BookingModel,
  BookingInvoiceModel,
  ReviewsModel,
  MasterDataModel,
  ConfigurationModel,
  CounterModel,
  AdminPasswordModel,
  ClientQuestionModel,
  QuotationModel,
  PaymentsModel,
  ClientNotificationsModel,
  TaskerNotificationsModel,
  FCMTokensModel,
  ClientPolicyModel,
  ClientTermsModel,
]);

@Module({
  imports: [models],
  exports: [models],
})
export class DbModule {}
