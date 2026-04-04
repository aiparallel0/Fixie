import { Injectable } from '@nestjs/common';
import { IDeliveryProvider, DeliveryQuote, DeliveryOrder } from '../interfaces/delivery-provider.interface';

@Injectable()
export class InternalDeliveryProvider implements IDeliveryProvider {
  async getQuote(from: string, to: string, weight: number): Promise<DeliveryQuote> {
    return { provider: 'Fixie Internal', estimatedDays: 1, cost: 5.0, currency: 'USD' };
  }

  async createOrder(from: string, to: string, details: Record<string, any>): Promise<DeliveryOrder> {
    return {
      trackingNumber: `FIXIE-${Date.now()}`,
      provider: 'Fixie Internal',
      estimatedDelivery: new Date(Date.now() + 86400000),
      status: 'CREATED',
    };
  }

  async trackOrder(trackingNumber: string): Promise<string> {
    return 'IN_TRANSIT';
  }
}
