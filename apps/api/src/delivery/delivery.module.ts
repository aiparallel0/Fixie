import { Module } from '@nestjs/common';
import { DeliveryService } from './delivery.service';
import { InternalDeliveryProvider } from './providers/internal-delivery.provider';
import { ExternalDeliveryProvider } from './providers/external-delivery.provider';

@Module({
  providers: [DeliveryService, InternalDeliveryProvider, ExternalDeliveryProvider],
  exports: [DeliveryService],
})
export class DeliveryModule {}
