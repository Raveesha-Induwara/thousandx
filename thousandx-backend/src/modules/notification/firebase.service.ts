import { Injectable, Inject } from '@nestjs/common';
import * as admin from 'firebase-admin';

@Injectable()
export class FirebaseService {
    constructor(@Inject('FIREBASE_ADMIN') private firebaseAdmin: admin.app.App) {}

    async sendNotification(tokens:string[], message:string) {
        const messagePayLoad = {
            notification: {
                title: "New message",
                body: message
            },
            tokens: tokens
        };

        const response = await this.firebaseAdmin.messaging().sendEachForMulticast({
            tokens: tokens,
            notification: messagePayLoad.notification,
        });
        return response;
    }
}