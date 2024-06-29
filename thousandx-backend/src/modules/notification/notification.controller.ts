import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { FirebaseService } from './firebase.service';
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { NotificationToClientDto, NotificationToTaskerDto } from './dto/add-notification.dto';
import { ClientNotifications } from '../db-module/schemas/notifications-client.schema';
import { TaskerNotifications } from '../db-module/schemas/notifications-tasker.schema';
import { NotificationsService } from './notification.service';

@ApiTags("Notification")
@Controller('notification')
export class NotificationController {
    constructor(private readonly firebaseService: FirebaseService, private readonly notificationService: NotificationsService) {}

    @Post('send')
    @ApiOperation({ summary: "Send notification" })
    async sendNotification(@Body('token') token:string, @Body('message') message:string) {
        return await this.firebaseService.sendNotification(token, message);
    }

    @Post("notification-client")
    @ApiOperation({ summary: "new notification to client" })
    async addNotificationToClient(
      @Body() addClientNotificationDto: NotificationToClientDto,
    ): Promise<ClientNotifications> {
      return this.notificationService.addNotificationToClient(addClientNotificationDto);
    }

    @Post("notification-tasker")
    @ApiOperation({ summary: "new notification to tasker" })
    async addNotificationToTasker(
      @Body() addTaskerNotificationDto: NotificationToTaskerDto,
    ): Promise<ClientNotifications> {
      return this.notificationService.addNotificationToTasker(addTaskerNotificationDto);
    }

    @Get("notification-client/:id")
    @ApiOperation({ summary: "Get all notifications for a client" })
    async getClientNotificationList(@Param("id") id: string): Promise<ClientNotifications[]> {
      return this.notificationService.getClientNotificationList(id);
    }

    @Get("notification-tasker/:id")
    @ApiOperation({ summary: "Get all notifications for a tasker" })
    async getTaskerNotificationList(@Param("id") id: string): Promise<TaskerNotifications[]> {
      return this.notificationService.getTaskerNotificationList(id);
    }
}