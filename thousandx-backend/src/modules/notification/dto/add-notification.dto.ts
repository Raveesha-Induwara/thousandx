import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString } from "class-validator";

export class NotificationToClientDto {
  @ApiProperty()
  @IsString()
  clientID: string;

  @ApiProperty()
  @IsString()
  notification: string;

}

export class NotificationToTaskerDto {
  @ApiProperty()
  @IsString()
  taskerID: string;

  @ApiProperty()
  @IsString()
  notification: string;

}

export class FCMTokenDto {
  @ApiProperty()
  @IsString()
  userID: string;

  // @ApiProperty()
  // @IsString()
  // deviceID: string;

  @ApiProperty()
  @IsString()
  fcmToken: string;

}