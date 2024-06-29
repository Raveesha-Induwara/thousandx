import { Injectable } from "@nestjs/common";
import { ClientNotifications, ClientNotificationsDocument } from "../db-module/schemas/notifications-client.schema";
import {
  TaskerNotifications,
  TaskerNotificationsDocument,
} from "../db-module/schemas/notifications-tasker.schema";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { NotificationToClientDto, NotificationToTaskerDto } from "./dto/add-notification.dto";
import { v4 as uuid } from "uuid";

@Injectable()
export class NotificationsService {
  constructor(
    @InjectModel(ClientNotifications.name)
    private readonly clientNotificationsModel: Model<ClientNotificationsDocument>,

    @InjectModel(TaskerNotifications.name)
    private readonly taskerNotificationsModel: Model<TaskerNotificationsDocument>,
  ) {}

  async addNotificationToClient(
    request: NotificationToClientDto,
  ): Promise<any> {
    var today = new Date();
    const todayDate = today.toISOString().split("T")[0];
    const currentTime = today.toLocaleTimeString('en-LK', { hour: '2-digit', minute: '2-digit', hour12: false });

      const notification = {
        message: request.notification,
        date: todayDate,
        time: currentTime,
      };

      const existingClient = await this.clientNotificationsModel.findOne({
        clientID: request.clientID,
      });

      if (existingClient) {
        existingClient.notification.push(notification);
        await existingClient.save();
      } else {
        const newNotificationToClient: ClientNotifications = {
          _id: uuid(),
          clientID: request.clientID,
          notification: [
            {
              message: request.notification,
              date: todayDate,
              time: currentTime,
            },
          ],
        };
        await this.clientNotificationsModel.create(newNotificationToClient);
      }
  }

  async addNotificationToTasker(
    request: NotificationToTaskerDto,
  ): Promise<any> {
    var today = new Date();
    const todayDate = today.toISOString().split("T")[0];
    const currentTime = today.toLocaleTimeString('en-LK', { hour: '2-digit', minute: '2-digit', hour12: false });

    const notification = {
      message: request.notification,
      date: todayDate,
      time: currentTime,
    };

    const existingTasker = await this.taskerNotificationsModel.findOne({
      taskerID: request.taskerID,
    });

    if (existingTasker) {
      existingTasker.notification.push(notification);
      await existingTasker.save();
    } else {
      const newNotificationToTasker: TaskerNotifications = {
        _id: uuid(),
        taskerID: request.taskerID,
        notification: [
          {
            message: request.notification,
            date: todayDate,
            time: currentTime,
          },
        ],
      };
      await this.taskerNotificationsModel.create(newNotificationToTasker);
    }
  }

  async getClientNotificationList(id: string): Promise<ClientNotifications[]> {
    const clientNotifications = await this.clientNotificationsModel
      .find({ clientID: id })
      .exec();
    return clientNotifications.map((d) => d.toJSON());
  }

  async getTaskerNotificationList(id: string): Promise<TaskerNotifications[]> {
    const taskerNotifications = await this.taskerNotificationsModel
      .find({ taskerID: id })
      .exec();
    return taskerNotifications.map((d) => d.toJSON());
  }
}