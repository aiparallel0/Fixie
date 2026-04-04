import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';
import { INotificationProvider, NotificationPayload } from '../interfaces/notification-provider.interface';

/**
 * Push notification provider via Firebase Cloud Messaging (FCM).
 * Replaces the previous Twilio SMS stub.
 *
 * `payload.to` must be a valid FCM device registration token.
 * `payload.data` may carry arbitrary key/value pairs sent as FCM data payload.
 *
 * Required env vars:
 *   FIREBASE_PROJECT_ID       — e.g. my-project-b68c8
 *   FIREBASE_CLIENT_EMAIL     — service account email
 *   FIREBASE_PRIVATE_KEY      — service account private key (-----BEGIN ... -----)
 */
@Injectable()
export class SmsNotificationProvider implements INotificationProvider, OnModuleInit {
  private readonly logger = new Logger(SmsNotificationProvider.name);
  private initialized = false;

  constructor(private readonly config: ConfigService) {}

  onModuleInit(): void {
    const projectId = this.config.get<string>('FIREBASE_PROJECT_ID');
    const clientEmail = this.config.get<string>('FIREBASE_CLIENT_EMAIL');
    const privateKey = this.config.get<string>('FIREBASE_PRIVATE_KEY');

    if (!projectId || !clientEmail || !privateKey) {
      this.logger.warn('Firebase credentials not fully configured — push notifications disabled');
      return;
    }

    // Avoid re-initializing if another module has already done so.
    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId,
          clientEmail,
          privateKey: privateKey.replace(/\\n/g, '\n'),
        }),
      });
    }

    this.initialized = true;
    this.logger.log(`Firebase Admin SDK initialized (project: ${projectId})`);
  }

  async send(payload: NotificationPayload): Promise<void> {
    if (!this.initialized) {
      this.logger.warn('Firebase not initialized — push notification not sent');
      return;
    }

    try {
      const message: admin.messaging.Message = {
        token: payload.to,
        notification: {
          title: payload.subject || 'Fixie',
          body: payload.body,
        },
        data: this.toStringRecord(payload.data),
      };

      const messageId = await admin.messaging().send(message);
      this.logger.log(`FCM push sent — messageId=${messageId}`);
    } catch (err: any) {
      this.logger.error(`Failed to send FCM push to ${payload.to}: ${err.message}`);
    }
  }

  // ─── Private helpers ───────────────────────────────────────────────────────

  private toStringRecord(
    data: Record<string, any> | undefined,
  ): Record<string, string> | undefined {
    if (!data) return undefined;
    return Object.fromEntries(
      Object.entries(data).map(([k, v]) => [k, String(v)]),
    );
  }
}
