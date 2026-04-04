export interface DeliveryQuote {
  provider: string;
  estimatedDays: number;
  cost: number;
  currency: string;
}

export interface DeliveryOrder {
  trackingNumber: string;
  provider: string;
  estimatedDelivery: Date;
  status: string;
}

export interface IDeliveryProvider {
  getQuote(from: string, to: string, weight: number): Promise<DeliveryQuote>;
  createOrder(from: string, to: string, details: Record<string, any>): Promise<DeliveryOrder>;
  trackOrder(trackingNumber: string): Promise<string>;
}
