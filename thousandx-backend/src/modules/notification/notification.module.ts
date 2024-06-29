import { Module } from '@nestjs/common';
import { NotificationController } from './notification.controller';
import { FirebaseModule } from './firebase.module';
import { FirebaseService } from './firebase.service';
import { NotificationsService } from './notification.service';
import { DbModule } from '../db-module/db.module';

@Module({
  imports: [FirebaseModule, DbModule],
  controllers: [NotificationController],
  providers: [FirebaseService, NotificationsService]
})
export class NotificationModule {}