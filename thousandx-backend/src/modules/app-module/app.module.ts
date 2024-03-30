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
import { ConfigModule } from "@nestjs/config";
import { ServiceCategoryModule } from "../service-category/service-category.module";
import { LocationModule } from "../location/location.module";
import { ServiceModule } from "../service/service.module";
import {DbModule} from "../db-module/db.module";
import {Configuration} from "../../common/Configuration";
import { BookingInvoiceModule } from "../booking-invoice/booking-invoice.module";
import { ServiceDetailsModule } from "../serviceprovider-profileDetails/serviceDetails.module";
import { CompletedOrderModule } from "../completed-order/completedOrder.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [Configuration],
    }),
    MongooseModule.forRoot(process.env.DB_URL, { dbName: process.env.DB_NAME  }, ),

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
    // MasterDataModule,
    // MdModule,
    // FileModule,
    // SyncModule,
    ServiceCategoryModule,
    LocationModule,
    ServiceModule,
    ServiceDetailsModule,
    CompletedOrderModule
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
    // {
    //   provide: APP_INTERCEPTOR,
    //   useClass: DateInterceptor,
    // },
    AppService,
  ],
})
export class AppModule {}
