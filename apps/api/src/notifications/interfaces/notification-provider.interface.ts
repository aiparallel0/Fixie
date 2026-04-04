export interface NotificationPayload {
  to: string;
  subject?: string;
  body: string;
  data?: Record<string, any>;
}

export interface INotificationProvider {
  send(payload: NotificationPayload): Promise<void>;
}
