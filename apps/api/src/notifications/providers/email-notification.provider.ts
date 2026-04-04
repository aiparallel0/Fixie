import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { INotificationProvider, NotificationPayload } from '../interfaces/notification-provider.interface';

@Injectable()
export class EmailNotificationProvider implements INotificationProvider {
  private readonly logger = new Logger(EmailNotificationProvider.name);
  private transporter: nodemailer.Transporter;

  constructor(private readonly config: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: config.get('SMTP_HOST', 'smtp.sendgrid.net'),
      port: config.get<number>('SMTP_PORT', 587),
      auth: {
        user: config.get('SMTP_USER'),
        pass: config.get('SMTP_PASSWORD'),
      },
    });
  }

  async send(payload: NotificationPayload): Promise<void> {
    try {
      await this.transporter.sendMail({
        from: this.config.get('EMAIL_FROM', 'noreply@fixie.app'),
        to: payload.to,
        subject: payload.subject || 'Fixie Notification',
        text: payload.body,
        html: `<p>${payload.body}</p>`,
      });
    } catch (err) {
      this.logger.error(`Failed to send email to ${payload.to}: ${err.message}`);
    }
  }
}
