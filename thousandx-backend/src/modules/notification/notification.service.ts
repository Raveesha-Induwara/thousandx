import { Injectable } from "@nestjs/common";
import { ClientNotifications, ClientNotificationsDocument } from "../db-module/schemas/notifications-client.schema";
import {
  TaskerNotifications,
  TaskerNotificationsDocument,
} from "../db-module/schemas/notifications-tasker.schema";
import { FCMTokens, FCMTokenDocument } from "../db-module/schemas/fcm-token.schema";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { NotificationToClientDto, NotificationToTaskerDto, FCMTokenDto } from "./dto/add-notification.dto";
import { v4 as uuid } from "uuid";

@Injectable()
export class NotificationsService {
  constructor(
    @InjectModel(ClientNotifications.name)
    private readonly clientNotificationsModel: Model<ClientNotificationsDocument>,

    @InjectModel(TaskerNotifications.name)
    private readonly taskerNotificationsModel: Model<TaskerNotificationsDocument>,

    @InjectModel(FCMTokens.name)
    private readonly fcmTokensModel: Model<FCMTokenDocument>,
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

  async saveFCMTokens(
    request: FCMTokenDto,
  ): Promise<any> {

    const existingUser = await this.fcmTokensModel.findOne({
      userID: request.userID,
    });

    const existingToken = await this.fcmTokensModel.findOne({userID: request.userID, tokens:[{fcmToken: request.fcmToken}]})
    if (existingUser) {
      existingUser.tokens.push({fcmToken: request.fcmToken});
      await existingUser.save();
    } else if (existingToken) {
      return;
    } else {
      const newUserFCMToken: FCMTokens = {
        _id: uuid(),
        userID: request.userID,
        // deviceID: request.deviceID,
        tokens:[
          {fcmToken: request.fcmToken}
        ]
      };
      await this.fcmTokensModel.create(newUserFCMToken);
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

  async getFCMTokensList(id: string): Promise<FCMTokens[]> {
    const fcmTokens = await this.fcmTokensModel
      .find({ userID: id })
      .exec();
    return fcmTokens.map((d) => d.toJSON());
  }
}