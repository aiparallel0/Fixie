import { IsEnum, IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { RepairStatus, DeliveryType } from '@fixie/shared';

export class UpdateRepairRequestDto {
  @ApiPropertyOptional({ enum: RepairStatus }) @IsEnum(RepairStatus) @IsOptional() status?: RepairStatus;
  @ApiPropertyOptional() @IsUUID() @IsOptional() assignedShopId?: string;
  @ApiPropertyOptional() @IsUUID() @IsOptional() assignedFixerId?: string;
  @ApiPropertyOptional() @IsNumber() @IsOptional() estimatedCost?: number;
  @ApiPropertyOptional() @IsNumber() @IsOptional() finalCost?: number;
  @ApiPropertyOptional() @IsString() @IsOptional() scheduledAt?: string;
  @ApiPropertyOptional({ enum: DeliveryType }) @IsEnum(DeliveryType) @IsOptional() deliveryType?: DeliveryType;
}
