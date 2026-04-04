import { Injectable, Logger } from '@nestjs/common';
import { EmailNotificationProvider } from './providers/email-notification.provider';
import { SmsNotificationProvider } from './providers/sms-notification.provider';
import { SendNotificationDto, NotificationChannel } from './dto/send-notification.dto';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(
    private readonly emailProvider: EmailNotificationProvider,
    private readonly pushProvider: SmsNotificationProvider,
  ) {}

  async send(dto: SendNotificationDto): Promise<void> {
    switch (dto.channel) {
      case NotificationChannel.EMAIL:
        return this.emailProvider.send({ to: dto.to, subject: dto.subject, body: dto.body });
      case NotificationChannel.SMS:
      case NotificationChannel.PUSH:
        return this.pushProvider.send({ to: dto.to, subject: dto.subject, body: dto.body });
      default:
        this.logger.warn(`Unsupported notification channel: ${dto.channel}`);
    }
  }

  async notifyRepairStatusChange(email: string, status: string, requestId: string): Promise<void> {
    await this.send({
      channel: NotificationChannel.EMAIL,
      to: email,
      subject: 'Fixie - Repair Request Update',
      body: `Your repair request #${requestId} status has been updated to: ${status}`,
    });
  }
}
