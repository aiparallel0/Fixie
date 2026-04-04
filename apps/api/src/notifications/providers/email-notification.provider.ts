import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Resend } from 'resend';
import { INotificationProvider, NotificationPayload } from '../interfaces/notification-provider.interface';

/**
 * Email notifications via Resend (https://resend.com).
 * Replaces the previous nodemailer/SendGrid provider.
 *
 * Required env var: RESEND_API_KEY
 */
@Injectable()
export class EmailNotificationProvider implements INotificationProvider {
  private readonly logger = new Logger(EmailNotificationProvider.name);
  private readonly resend: Resend;
  private readonly from: string;

  constructor(private readonly config: ConfigService) {
    const apiKey = this.config.get<string>('RESEND_API_KEY', '');
    this.resend = new Resend(apiKey);
    this.from = this.config.get<string>('EMAIL_FROM', 'noreply@portearchive.com');
  }

  async send(payload: NotificationPayload): Promise<void> {
    if (!this.config.get('RESEND_API_KEY')) {
      this.logger.warn('RESEND_API_KEY not configured — email not sent');
      return;
    }

    try {
      await this.resend.emails.send({
        from: this.from,
        to: payload.to,
        subject: payload.subject || 'Fixie Notification',
        html: `<p>${payload.body}</p>`,
        text: payload.body,
      });
    } catch (err: any) {
      this.logger.error(`Failed to send email to ${payload.to}: ${err.message}`);
    }
  }
}

