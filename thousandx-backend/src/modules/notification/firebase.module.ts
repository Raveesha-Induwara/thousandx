import { Module } from "@nestjs/common";
import * as admin from "firebase-admin";
import { FirebaseService } from "./firebase.service";
import { ConfigModule } from "@nestjs/config";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Makes the ConfigModule global, no need to import it in other modules
    }),
  ],
  providers: [
    {
      provide: "FIREBASE_ADMIN",
      useFactory: () => {
        return admin.initializeApp({
          credential: admin.credential.cert(
            require("../../../firebase-notification-config.json"),
          ),
        });
      },
    },
    FirebaseService,
  ],
  exports: [
    FirebaseService,
    "FIREBASE_ADMIN", // Export the FIREBASE_ADMIN provider
  ],
})
export class FirebaseModule {}
