import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateFcmTokenDto {
  @ApiProperty({ description: 'FCM device registration token from firebase/messaging getToken()' })
  @IsString()
  @IsNotEmpty()
  fcmToken: string;
}
