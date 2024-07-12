import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
// import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
// import { JwtAuthGuard } from '../auth/jwt-auth.guard';
// import { DateInterceptor } from '../common/DateInterceptor';
// import { FileUrlInterceptor } from '../common/FileUrlInterceptor';
import { AuthModule } from "../auth/auth.module";
import { MongooseModule } from "@nestjs/mongoose";
import { UserModule } from "../user/user.module";
// import { FoodModule } from '../food/food.module';
// import { MealModule } from '../meal/meal.module';
// import { AdminModule } from '../admin/admin.module';
// import { MasterDataModule } from '../admin/masterdata/master-data.module';
// import { MasterDataModule as MdModule } from '../masterdata/masterdata.module';
// import { FileModule } from '../files-module/file.module';
// import { SyncModule } from '../sync/sync.module';
import { AcceptLanguageResolver, I18nModule, QueryResolver } from "nestjs-i18n";
import * as path from "path";
import { BookingModule } from "../booking/booking.module";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { ServiceCategoryModule } from "../service-category/service-category.module";
import { DbModule } from "../db-module/db.module";
import { Configuration } from "../../common/Configuration";
import { BookingInvoiceModule } from "../booking-invoice/booking-invoice.module";
import { ReviewsModule } from "../reviews/reviews.module";
import { APP_INTERCEPTOR } from "@nestjs/core";
import { DateInterceptor } from "./DateInterceptor";
import { FileModule } from "@sezenta/nest-files-s3";
import { MasterdataModule } from "../masterdata-module/masterdata.module";
import { ClientQuestionsModule } from "../quections/client-quections.module";
import { QuotationModule } from "../quotation/quotation.module";
import { PaymentModule } from '../payment/payment.module';
import { NotificationModule } from "../notification/notification.module";
import { ClientPolicyModule } from "../privacy-policy/client-policy.module";
import { ClientTermsModule } from "../term-of-use/client-terms.module";
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [Configuration],
    }),
    MongooseModule.forRoot(process.env.DB_URL, { dbName: process.env.DB_NAME }),
    FileModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configs: ConfigService) => {
        return {
          s3Bucket: configs.get<string>("files.s3Bucket") ?? "",
          filesUrl: configs.get<string>("files.baseUrl") ?? "",
        };
      },
    }),
    I18nModule.forRoot({
      fallbackLanguage: "en",
      viewEngine: "none" as any,
      loaderOptions: {
        path: path.join(__dirname, "/i18n/"),
        watch: true,
      },
      resolvers: [
        { use: QueryResolver, options: ["lang"] },
        AcceptLanguageResolver,
      ],
    }),
    AuthModule,
    BookingInvoiceModule,
    DbModule,
    UserModule,
    BookingModule,
    // FoodModule,
    // MealModule,
    // AdminModule,
    MasterdataModule,
    // MdModule,
    // FileModule,
    // SyncModule,
    ServiceCategoryModule,
    ReviewsModule,
    ClientQuestionsModule,
    QuotationModule,
    PaymentModule,
    NotificationModule,
    ClientPolicyModule,
    ClientTermsModule,
  ],
  controllers: [AppController],
  providers: [
    // {
    //   provide: APP_GUARD,
    //   useClass: JwtAuthGuard,
    // },
    // {
    //   provide: APP_INTERCEPTOR,
    //   useClass: FileUrlInterceptor,
    // },
    {
      provide: APP_INTERCEPTOR,
      useClass: DateInterceptor,
    },
    AppService,
  ],
})
export class AppModule {}
