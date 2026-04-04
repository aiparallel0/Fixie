import { Module } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { EmailNotificationProvider } from './providers/email-notification.provider';
import { SmsNotificationProvider } from './providers/sms-notification.provider';

@Module({
  providers: [NotificationsService, EmailNotificationProvider, SmsNotificationProvider],
  exports: [NotificationsService],
})
export class NotificationsModule {}
