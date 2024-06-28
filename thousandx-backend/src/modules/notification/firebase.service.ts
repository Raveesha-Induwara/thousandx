import { Injectable, Inject } from '@nestjs/common';
import * as admin from 'firebase-admin';

@Injectable()
export class FirebaseService {
    constructor(@Inject('FIREBASE_ADMIN') private firebaseAdmin: admin.app.App) {}

    async sendNotification(token:string, message:string) {
        const messagePayLoad = {
            notification: {
                title: "New message",
                body: message
            },
            token
        };

        const response = await this.firebaseAdmin.messaging().send(messagePayLoad);
        return response;
    }
}