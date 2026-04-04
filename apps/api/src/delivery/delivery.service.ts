import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InternalDeliveryProvider } from './providers/internal-delivery.provider';
import { ExternalDeliveryProvider } from './providers/external-delivery.provider';
import { IDeliveryProvider } from './interfaces/delivery-provider.interface';

@Injectable()
export class DeliveryService {
  private readonly provider: IDeliveryProvider;

  constructor(
    config: ConfigService,
    private readonly internalProvider: InternalDeliveryProvider,
    private readonly externalProvider: ExternalDeliveryProvider,
  ) {
    const providerName = config.get('DELIVERY_PROVIDER', 'internal');
    this.provider = providerName === 'external' ? this.externalProvider : this.internalProvider;
  }

  async getQuote(from: string, to: string, weight: number) {
    return this.provider.getQuote(from, to, weight);
  }

  async createOrder(from: string, to: string, details: Record<string, any>) {
    return this.provider.createOrder(from, to, details);
  }

  async trackOrder(trackingNumber: string) {
    return this.provider.trackOrder(trackingNumber);
  }
}
