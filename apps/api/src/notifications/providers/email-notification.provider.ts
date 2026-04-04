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
        html: this.wrapHtml(payload.subject || 'Fixie Notification', payload.body),
        text: payload.body,
      });
    } catch (err: any) {
      this.logger.error(`Failed to send email to ${payload.to}: ${err.message}`);
    }
  }

  // ─── Private ────────────────────────────────────────────────────────────────

  private wrapHtml(subject: string, body: string): string {
    return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:32px 0">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:8px;overflow:hidden">
        <tr><td style="background:#2563eb;padding:24px 32px">
          <h1 style="margin:0;color:#ffffff;font-size:20px;font-weight:600">🔧 Fixie</h1>
        </td></tr>
        <tr><td style="padding:32px">
          <h2 style="margin:0 0 16px;color:#18181b;font-size:18px">${subject}</h2>
          <div style="color:#3f3f46;font-size:15px;line-height:1.6">${body}</div>
        </td></tr>
        <tr><td style="padding:24px 32px;background:#fafafa;text-align:center;color:#a1a1aa;font-size:12px">
          © ${new Date().getFullYear()} Fixie · <a href="https://www.portearchive.com/fixie" style="color:#2563eb;text-decoration:none">portearchive.com/fixie</a>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
  }
}

