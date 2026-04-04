import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum NotificationChannel {
  EMAIL = 'EMAIL',
  SMS = 'SMS',
  PUSH = 'PUSH',
}

export class SendNotificationDto {
  @ApiProperty({ enum: NotificationChannel }) @IsEnum(NotificationChannel) channel: NotificationChannel;
  @ApiProperty() @IsString() @IsNotEmpty() to: string;
  @ApiPropertyOptional() @IsString() @IsOptional() subject?: string;
  @ApiProperty() @IsString() @IsNotEmpty() body: string;
}
