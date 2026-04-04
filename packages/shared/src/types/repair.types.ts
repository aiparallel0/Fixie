import { DeviceCondition } from './device.types';

export enum RepairStatus {
  PENDING = 'PENDING',
  MATCHED = 'MATCHED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum DeliveryType {
  PICKUP = 'PICKUP',
  DROP_OFF = 'DROP_OFF',
  SHOP_VISIT = 'SHOP_VISIT',
}

export interface RepairRequest {
  id: string;
  customerId: string;
  deviceModelId?: string;
  customDeviceName?: string;
  condition: DeviceCondition;
  issueDescription: string;
  photos: string[];
  status: RepairStatus;
  assignedShopId?: string;
  assignedFixerId?: string;
  deliveryType: DeliveryType;
  estimatedCost?: number;
  finalCost?: number;
  scheduledAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
