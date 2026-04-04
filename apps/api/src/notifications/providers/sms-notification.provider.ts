import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { INotificationProvider, NotificationPayload } from '../interfaces/notification-provider.interface';

@Injectable()
export class SmsNotificationProvider implements INotificationProvider {
  private readonly logger = new Logger(SmsNotificationProvider.name);

  constructor(private readonly config: ConfigService) {}

  async send(payload: NotificationPayload): Promise<void> {
    // Twilio integration stub - requires twilio credentials
    const accountSid = this.config.get('TWILIO_ACCOUNT_SID');
    const authToken = this.config.get('TWILIO_AUTH_TOKEN');
    const from = this.config.get('TWILIO_PHONE_NUMBER');

    if (!accountSid || !authToken) {
      this.logger.warn('Twilio credentials not configured, SMS not sent');
      return;
    }

    this.logger.log(`SMS stub: to=${payload.to}, body=${payload.body.substring(0, 50)}`);
    // const client = require('twilio')(accountSid, authToken);
    // await client.messages.create({ body: payload.body, from, to: payload.to });
  }
}
