import { ApiProperty } from '@nestjs/swagger';
import { RepairStatus, DeliveryType, DeviceCondition } from '@fixie/shared';

export class RepairRequestResponseDto {
  @ApiProperty() id: string;
  @ApiProperty() customerId: string;
  @ApiProperty() condition: DeviceCondition;
  @ApiProperty() issueDescription: string;
  @ApiProperty() status: RepairStatus;
  @ApiProperty() deliveryType: DeliveryType;
  @ApiProperty({ nullable: true }) estimatedCost: number;
  @ApiProperty({ nullable: true }) finalCost: number;
  @ApiProperty({ nullable: true }) scheduledAt: Date;
  @ApiProperty() createdAt: Date;
}
